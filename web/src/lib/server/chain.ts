import {
  BaseError,
  ContractFunctionRevertedError,
  createPublicClient,
  createWalletClient,
  encodeAbiParameters,
  http,
  isAddress,
  keccak256,
  parseEventLogs,
  toBytes,
  type Address,
  type Hex,
  type Log,
} from "viem";
import { createHmac } from "node:crypto";
import { mnemonicToAccount } from "viem/accounts";
import {
  aevumFork,
  aevumTestnet,
  dropSafeAbi,
  localAnvil,
  txUrl,
} from "@aevum-kit/aevum";

const networkKey = process.env.DROPSAFE_NETWORK ?? "aevum";
export const chain =
  networkKey === "fork"
    ? aevumFork
    : networkKey === "local"
      ? localAnvil
      : aevumTestnet;
export const isAevum = chain.id === aevumTestnet.id;
const rpcUrl =
  process.env.DROPSAFE_RPC_URL?.trim() || chain.rpcUrls.default.http[0];

function need(name: string): string {
  const v = process.env[name]?.trim();
  if (!v) throw new Error(`${name} is not set. See web/.env.example.`);
  return v;
}

export function dropSafeAddress(): Address {
  const v = need("DROPSAFE_ADDRESS");
  if (!isAddress(v)) throw new Error("DROPSAFE_ADDRESS is not an address.");
  return v;
}

export const publicClient = createPublicClient({
  chain,
  transport: http(rpcUrl, { timeout: 30_000, retryCount: 4 }),
});

/** Every demo role is one account of DEMO_MNEMONIC. Index 0 deployed DropSafe, so it can verify payees. */
export const ROLES = {
  platform: 0,
  buyer: 1,
  merchant: 2,
  merchant2: 3,
  rider: 4,
  shopper: 5,
  ops: 6,
  dispatch: 7,
  attacker: 8,
} as const;
export type Role = keyof typeof ROLES;

export const ROLE_LABEL: Record<Role, string> = {
  platform: "DropSafe platform",
  buyer: "Buyer (Ada)",
  merchant: "Northwind Goods",
  merchant2: "Kite Electronics",
  rider: "Rider (Tomas)",
  shopper: "Ada's shopping agent",
  ops: "Northwind ops agent",
  dispatch: "Northwind dispatch agent",
  attacker: "Attacker",
};

const accounts = new Map<Role, ReturnType<typeof mnemonicToAccount>>();
export function account(role: Role) {
  let a = accounts.get(role);
  if (!a) {
    a = mnemonicToAccount(need("DEMO_MNEMONIC"), { addressIndex: ROLES[role] });
    accounts.set(role, a);
  }
  return a;
}
export const addressOf = (role: Role): Address => account(role).address;

export function roleOf(address: Address | undefined): Role | undefined {
  if (!address) return undefined;
  return (Object.keys(ROLES) as Role[]).find(
    (r) => addressOf(r).toLowerCase() === address.toLowerCase(),
  );
}

export function walletOf(role: Role) {
  return createWalletClient({
    account: account(role),
    chain,
    transport: http(rpcUrl, { timeout: 30_000, retryCount: 4 }),
  });
}

/**
 * The buyer's delivery code, derived from DEMO_SECRET so the app needs no database.
 * shortcut: 12 base32 chars (60 bits) can be brute-forced offline from the on-chain hash with enough GPUs;
 * production should hand the buyer a 128-bit secret in a QR code instead.
 */
export function deliveryCodeText(orderId: Hex): string {
  const mac = createHmac("sha256", need("DEMO_SECRET"))
    .update(orderId)
    .digest();
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < 12; i++) out += alphabet[mac[i]! % alphabet.length];
  return `${out.slice(0, 4)}-${out.slice(4, 8)}-${out.slice(8)}`;
}

export const codeToBytes32 = (text: string): Hex =>
  keccak256(toBytes(text.trim().toUpperCase()));
export const codeHashOf = (orderId: Hex, code: Hex): Hex =>
  keccak256(
    encodeAbiParameters(
      [{ type: "bytes32" }, { type: "bytes32" }],
      [orderId, code],
    ),
  );

export interface TxResult {
  ok: boolean;
  hash?: Hex;
  url?: string;
  /** The contract's custom error name when the call reverted, e.g. "MerchantNotInMandate". */
  error?: string;
  message?: string;
}

/** Name of the custom error a failed call reverted with, if the contract gave one. */
export function revertName(e: unknown): string | undefined {
  if (e instanceof BaseError) {
    const r = e.walk((x) => x instanceof ContractFunctionRevertedError);
    if (r instanceof ContractFunctionRevertedError)
      return r.data?.errorName ?? r.reason ?? undefined;
  }
  return undefined;
}

export function shortError(e: unknown): string {
  if (e instanceof BaseError) return e.shortMessage;
  return e instanceof Error ? e.message : String(e);
}

const link = (hash: Hex) => (isAevum ? txUrl(hash) : undefined);

/** Aevum is safest with legacy (type 0) transactions. */
// Aevum charges a flat 1 gwei. The fork's estimate feeds on our own past txs and spirals, so pin it there.
export const txType = {
  type: "legacy",
  ...(isAevum ? {} : { gasPrice: 1_000_000_000n }),
} as const;

type Fn = (typeof dropSafeAbi)[number] extends infer I
  ? I extends { type: "function"; name: infer N }
    ? N
    : never
  : never;

/** The platform pays gas for every demo role, so a rise in gas price never stalls the demo. */
async function ensureGas(role: Role) {
  if (role === "platform") return;
  const need =
    (txType.gasPrice ?? (await publicClient.getGasPrice())) * 600_000n;
  if ((await publicClient.getBalance({ address: addressOf(role) })) >= need)
    return;
  const hash = await walletOf("platform").sendTransaction({
    account: account("platform"),
    to: addressOf(role),
    value: need * 4n,
    ...txType,
  } as never);
  await publicClient.waitForTransactionReceipt({ hash });
}

/**
 * Simulate, then send and wait for the receipt. With `proveRevert`, a call that would revert is still
 * sent (with a fixed gas limit) so the failure is recorded on chain and has an explorer link.
 */
export async function send(
  role: Role,
  functionName: Fn,
  args: readonly unknown[],
  opts: { proveRevert?: boolean } = {},
): Promise<TxResult> {
  const wallet = walletOf(role);
  await ensureGas(role);
  const call = {
    address: dropSafeAddress(),
    abi: dropSafeAbi,
    functionName,
    args,
    account: account(role),
  } as never;
  let error: string | undefined;
  try {
    await publicClient.simulateContract(call);
  } catch (e) {
    error = revertName(e);
    if (!opts.proveRevert || !error)
      return { ok: false, error, message: shortError(e) };
  }
  const hash = await wallet.writeContract({
    ...(call as object),
    ...txType,
    ...(error ? { gas: 300_000n } : {}),
  } as never);
  const receipt = await publicClient.waitForTransactionReceipt({ hash });
  return {
    ok: receipt.status === "success" && !error,
    hash,
    url: link(hash),
    error,
  };
}

/** For token transfers and approvals by a demo role. */
export async function sendToken(
  role: Role,
  request: {
    address: Address;
    abi: readonly unknown[];
    functionName: string;
    args: readonly unknown[];
  },
) {
  await ensureGas(role);
  const hash = await walletOf(role).writeContract({
    ...request,
    account: account(role),
    ...txType,
  } as never);
  await publicClient.waitForTransactionReceipt({ hash });
  return hash;
}

// ---------------------------------------------------------------- event scan

export type DropSafeLog = ReturnType<
  typeof parseEventLogs<typeof dropSafeAbi>
>[number];

const scan = {
  next: undefined as bigint | undefined,
  logs: [] as DropSafeLog[],
  at: 0,
  inflight: undefined as Promise<DropSafeLog[]> | undefined,
};

/** All DropSafe events since DROPSAFE_DEPLOY_BLOCK, in ≤1,000-block requests (Aevum's limit), cached per process. */
export function dropSafeLogs(fresh = false): Promise<DropSafeLog[]> {
  if (!fresh && Date.now() - scan.at < 2_000) return Promise.resolve(scan.logs);
  // One scan at a time, or parallel callers append the same range twice.
  scan.inflight ??= scanLogs().finally(() => (scan.inflight = undefined));
  return scan.inflight;
}

async function scanLogs(): Promise<DropSafeLog[]> {
  const head = await publicClient.getBlockNumber();
  let from =
    scan.next ?? BigInt(process.env.DROPSAFE_DEPLOY_BLOCK?.trim() || "0");
  while (from <= head) {
    const to = from + 999n > head ? head : from + 999n;
    const raw: Log[] = await publicClient.getLogs({
      address: dropSafeAddress(),
      fromBlock: from,
      toBlock: to,
    });
    scan.logs.push(...parseEventLogs({ abi: dropSafeAbi, logs: raw }));
    from = to + 1n;
  }
  scan.next = from;
  scan.at = Date.now();
  return scan.logs;
}
