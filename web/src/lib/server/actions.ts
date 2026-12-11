import {
  formatEther,
  formatUnits,
  maxUint256,
  parseEther,
  parseUnits,
  type Address,
  type Hex,
} from "viem";
import {
  authorizationWindow,
  checkoutTypedData,
  dropSafeAbi,
  erc20Abi,
  TUSD8_DECIMALS,
} from "@aevum-kit/aevum";
import {
  MERCHANT_NAME,
  productById,
  products,
  type MerchantRole,
} from "@/lib/catalog";
import {
  account,
  addressOf,
  chain,
  codeHashOf,
  codeToBytes32,
  deliveryCodeText,
  dropSafeAddress,
  dropSafeLogs,
  isAevum,
  publicClient,
  ROLE_LABEL,
  roleOf,
  ROLES,
  send,
  sendToken,
  walletOf,
  type Role,
  txType,
  type TxResult,
} from "./chain";

export const STATUS = [
  "None",
  "Paid",
  "Assigned",
  "Delivered",
  "Refunded",
  "Locked",
] as const;
const AGENT_ROLE = ["None", "Shopper", "Ops", "Dispatch"] as const;
const usd = (v: bigint) => formatUnits(v, TUSD8_DECIMALS);
const DAY = 86_400;

const read = <T>(functionName: string, args: readonly unknown[] = []) =>
  publicClient.readContract({
    address: dropSafeAddress(),
    abi: dropSafeAbi,
    functionName,
    args,
  } as never) as Promise<T>;

let tokenCache: Address | undefined;
export async function token(): Promise<Address> {
  tokenCache ??= await read<Address>("token");
  return tokenCache;
}

const balanceOf = async (who: Address) =>
  publicClient.readContract({
    address: await token(),
    abi: erc20Abi,
    functionName: "balanceOf",
    args: [who],
  });

// ---------------------------------------------------------------- the agents' scopes, as the demo sets them up

export const SCOPES = {
  shopper: {
    owner: "buyer",
    role: 1,
    perCall: "3",
    period: "6",
    periodSeconds: DAY,
    merchants: ["merchant", "merchant2"],
  },
  ops: {
    owner: "merchant",
    role: 2,
    perCall: "1.5",
    period: "5",
    periodSeconds: DAY,
    merchants: [],
  },
  dispatch: {
    owner: "merchant",
    role: 3,
    perCall: "0",
    period: "0",
    periodSeconds: DAY,
    merchants: [],
  },
} as const satisfies Record<
  string,
  {
    owner: Role;
    role: number;
    perCall: string;
    period: string;
    periodSeconds: number;
    merchants: readonly Role[];
  }
>;
export type AgentKey = keyof typeof SCOPES;

export function grantAgent(agent: AgentKey) {
  const s = SCOPES[agent];
  const expiry = BigInt(Math.floor(Date.now() / 1000) + 30 * DAY);
  return send(s.owner, "setAgent", [
    addressOf(agent),
    s.role,
    parseUnits(s.perCall, TUSD8_DECIMALS),
    parseUnits(s.period, TUSD8_DECIMALS),
    s.periodSeconds,
    expiry,
    s.merchants.map(addressOf),
  ]);
}

export const revokeAgent = (agent: AgentKey) =>
  send(SCOPES[agent].owner, "revokeAgent", [addressOf(agent)]);

// ---------------------------------------------------------------- setup

/**
 * Makes the demo ready to click, and keeps it running on the faucet's small amounts:
 * gas for every role, tUSD8 swept back to the buyer, payee names, the buyer's approval and the agents' scopes.
 * Safe to call repeatedly: every step checks first.
 */
export async function setup(): Promise<string[]> {
  const done: string[] = [];
  const platform = walletOf("platform");
  const tusd8 = await token();

  for (const role of Object.keys(ROLES) as Role[]) {
    if (role === "platform") continue;
    const bal = await publicClient.getBalance({ address: addressOf(role) });
    if (bal < parseEther("0.01")) {
      const hash = await platform.sendTransaction({
        to: addressOf(role),
        value: parseEther("0.03"),
        type: "legacy",
      });
      await publicClient.waitForTransactionReceipt({ hash });
      done.push(`Sent 0.03 tQDAY gas to ${ROLE_LABEL[role]}`);
    }
  }

  // Money flows buyer → merchants, rider, treasury. Sweep it back so a few faucet tUSD8 last forever.
  if ((await balanceOf(addressOf("buyer"))) < parseUnits("4", TUSD8_DECIMALS)) {
    for (const role of [
      "merchant",
      "merchant2",
      "rider",
      "platform",
    ] as const) {
      const bal = await balanceOf(addressOf(role));
      if (bal > 0n) {
        await sendToken(role, {
          address: tusd8,
          abi: erc20Abi,
          functionName: "transfer",
          args: [addressOf("buyer"), bal],
        });
        done.push(
          `Returned ${usd(bal)} tUSD8 from ${ROLE_LABEL[role]} to the buyer`,
        );
      }
    }
  }

  const allowance = await publicClient.readContract({
    address: tusd8,
    abi: erc20Abi,
    functionName: "allowance",
    args: [addressOf("buyer"), dropSafeAddress()],
  });
  if (allowance < parseUnits("1000", TUSD8_DECIMALS)) {
    await sendToken("buyer", {
      address: tusd8,
      abi: erc20Abi,
      functionName: "approve",
      args: [dropSafeAddress(), maxUint256],
    });
    done.push(
      "Buyer approved DropSafe, so the shopping agent can pay from the buyer's wallet into escrow",
    );
  }

  const names: [Role, string, boolean][] = [
    ["merchant", "Northwind Goods", true],
    ["merchant2", "Kite Electronics", true],
    ["rider", "Tomas (rider)", true],
    ["attacker", "Northwind Go0ds", false],
  ];
  for (const [role, name, verify] of names) {
    const [current, verified] = await read<
      [string, boolean, bigint, number, number]
    >("payees", [addressOf(role)]);
    if (current !== name) {
      await send(role, "setPayeeName", [name]);
      done.push(`${ROLE_LABEL[role]} registered the payee name "${name}"`);
    }
    if (verify && (current !== name || !verified)) {
      await send("platform", "verifyPayee", [addressOf(role)]);
      done.push(`Platform verified "${name}"`);
    }
  }

  for (const agent of Object.keys(SCOPES) as AgentKey[]) {
    const [owner, , , , , expiry] = await read<
      [Address, number, bigint, bigint, number, bigint, bigint, bigint]
    >("agents", [addressOf(agent)]);
    if (
      owner.toLowerCase() !== addressOf(SCOPES[agent].owner).toLowerCase() ||
      Number(expiry) < Date.now() / 1000 + DAY
    ) {
      await grantAgent(agent);
      done.push(
        `${ROLE_LABEL[SCOPES[agent].owner]} gave ${ROLE_LABEL[agent]} its scoped key`,
      );
    }
  }
  return done;
}

// ---------------------------------------------------------------- orders

export interface OrderView {
  id: Hex;
  buyer: string;
  merchant: string;
  merchantRole?: Role;
  rider?: string;
  amount: string;
  riderFee: string;
  deadline: number;
  status: (typeof STATUS)[number];
  wrongTries: number;
  needsApproval: boolean;
  product?: string;
  byAgent: boolean;
  events: { name: string; hash: Hex; by?: string; block: string }[];
  code?: string;
}

/** Order ids carry the catalog index in their last byte, so the app needs no database to name the product. */
function newOrderId(productId: string): Hex {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  bytes[31] = products.findIndex((p) => p.id === productId);
  return `0x${Buffer.from(bytes).toString("hex")}`;
}
const productName = (id: Hex) => products[parseInt(id.slice(-2), 16)]?.name;

export async function orders(withCodes = false): Promise<OrderView[]> {
  const logs = await dropSafeLogs();
  const byOrder = new Map<Hex, typeof logs>();
  for (const l of logs) {
    const id = (l.args as { orderId?: Hex }).orderId;
    if (id) byOrder.set(id, [...(byOrder.get(id) ?? []), l]);
  }
  const ids = [...byOrder.keys()].reverse().slice(0, 40);
  const raw = await publicClient.multicall({
    contracts: ids.map(
      (id) =>
        ({
          address: dropSafeAddress(),
          abi: dropSafeAbi,
          functionName: "orders",
          args: [id],
        }) as const,
    ),
    allowFailure: false,
  });
  return ids.map((id, i) => {
    const [
      buyer,
      merchant,
      rider,
      amount,
      riderFee,
      deadline,
      status,
      wrongTries,
      needsApproval,
    ] = raw[i] as unknown as [
      Address,
      Address,
      Address,
      bigint,
      bigint,
      bigint,
      number,
      number,
      boolean,
      Hex,
    ];
    const paid = byOrder.get(id)!.find((l) => l.eventName === "OrderPaid");
    const agent = (paid?.args as { agent?: Address } | undefined)?.agent;
    const label = (a: Address) => ROLE_LABEL[roleOf(a) as Role] ?? a;
    return {
      id,
      buyer: label(buyer),
      merchant: label(merchant),
      merchantRole: roleOf(merchant),
      rider:
        rider === "0x0000000000000000000000000000000000000000"
          ? undefined
          : label(rider),
      amount: usd(amount),
      riderFee: usd(riderFee),
      deadline: Number(deadline),
      status: STATUS[status] ?? "None",
      wrongTries,
      needsApproval,
      product: productName(id),
      byAgent: Boolean(
        agent && agent !== "0x0000000000000000000000000000000000000000",
      ),
      events: byOrder.get(id)!.map((l) => {
        const by = (l.args as { by?: Address }).by;
        return {
          name: l.eventName,
          hash: l.transactionHash,
          by: by ? label(by) : undefined,
          block: String(l.blockNumber),
        };
      }),
      code: withCodes ? deliveryCodeText(id) : undefined,
    };
  });
}

/** Checkout with no gas for the buyer: the buyer signs an EIP-3009 authorization, the platform submits it. */
export async function buy(
  productId: string,
): Promise<TxResult & { orderId?: Hex }> {
  const p = productById(productId);
  if (!p) return { ok: false, message: "Unknown product." };
  const id = newOrderId(p.id);
  const amount = parseUnits(p.price, TUSD8_DECIMALS);
  const merchant = addressOf(p.merchant);
  const deadline = BigInt(
    Math.floor(Date.now() / 1000) + p.deliveryHours * 3600,
  );
  const codeHash = codeHashOf(id, codeToBytes32(deliveryCodeText(id)));
  const nonce = await read<Hex>("authorizationNonce", [
    id,
    merchant,
    amount,
    deadline,
    codeHash,
  ]);
  const { validAfter, validBefore } = authorizationWindow(600);
  const sig = await walletOf("buyer").signTypedData({
    account: account("buyer"),
    ...checkoutTypedData(chain.id, await token(), {
      from: addressOf("buyer"),
      to: dropSafeAddress(),
      value: amount,
      validAfter,
      validBefore,
      nonce,
    }),
  });
  const r = `0x${sig.slice(2, 66)}` as Hex;
  const s = `0x${sig.slice(66, 130)}` as Hex;
  const v = parseInt(sig.slice(130, 132), 16);
  const res = await send("platform", "payWithAuthorization", [
    id,
    addressOf("buyer"),
    merchant,
    amount,
    deadline,
    codeHash,
    validBefore,
    v,
    r,
    s,
  ]);
  return { ...res, orderId: id };
}

export async function orderOf(id: Hex) {
  const o = await read<
    [
      Address,
      Address,
      Address,
      bigint,
      bigint,
      bigint,
      number,
      number,
      boolean,
      Hex,
    ]
  >("orders", [id]);
  return { merchantRole: roleOf(o[1]), amount: o[3], status: STATUS[o[6]] };
}

/** Merchant (or its dispatch agent) assigns the demo rider, paying them 10% of the order. */
export async function assign(
  id: Hex,
  by: "merchant" | "dispatch",
): Promise<TxResult> {
  const o = await orderOf(id);
  const owner = by === "merchant" ? (o.merchantRole ?? "merchant") : "dispatch";
  return send(owner, "assign", [id, addressOf("rider"), o.amount / 10n]);
}

/** A wrong code doesn't revert (the try must be recorded), so read the order back to tell the rider what happened. */
export async function release(id: Hex, codeText: string): Promise<TxResult> {
  const r = await send("rider", "release", [id, codeToBytes32(codeText)]);
  if (!r.ok) return r;
  const o = await read<
    [Address, Address, Address, bigint, bigint, bigint, number, number]
  >("orders", [id]);
  if (STATUS[o[6]] === "Delivered") return r;
  const left = 3 - o[7];
  return {
    ...r,
    ok: false,
    error: "WrongDeliveryCode",
    message:
      left > 0
        ? `Wrong code. ${left} ${left === 1 ? "try" : "tries"} left.`
        : "Wrong code three times. The order is locked for review.",
  };
}

export async function refund(id: Hex): Promise<TxResult> {
  const o = await orderOf(id);
  return send(o.merchantRole ?? "merchant", "refund", [id]);
}

/** The shopping agent's only way to spend: agentPay, checked against the buyer's mandate on chain. */
export async function agentBuy(
  productId: string,
  proveRevert = false,
  overrides: { merchant?: Address; price?: string } = {},
) {
  const p = productById(productId);
  if (!p) return { ok: false, message: "Unknown product." } as TxResult;
  const id = newOrderId(p.id);
  const deadline = BigInt(
    Math.floor(Date.now() / 1000) + p.deliveryHours * 3600,
  );
  const res = await send(
    "shopper",
    "agentPay",
    [
      id,
      overrides.merchant ?? addressOf(p.merchant),
      parseUnits(overrides.price ?? p.price, TUSD8_DECIMALS),
      deadline,
      codeHashOf(id, codeToBytes32(deliveryCodeText(id))),
    ],
    { proveRevert },
  );
  return { ...res, orderId: id };
}

// ---------------------------------------------------------------- dashboard

export async function overview() {
  const logs = await dropSafeLogs();
  const count = (name: string) =>
    logs.filter((l) => l.eventName === name).length;
  const agentRows = await Promise.all(
    (Object.keys(SCOPES) as AgentKey[]).map(async (agent) => {
      const [owner, role, perCallCap, periodCap, , expiry] = await read<
        [Address, number, bigint, bigint, number, bigint, bigint, bigint]
      >("agents", [addressOf(agent)]);
      const remaining = await read<bigint>("agentRemaining", [
        addressOf(agent),
      ]);
      return {
        key: agent,
        label: ROLE_LABEL[agent],
        address: addressOf(agent),
        owner: ROLE_LABEL[SCOPES[agent].owner],
        active:
          owner !== "0x0000000000000000000000000000000000000000" &&
          Number(expiry) > Date.now() / 1000,
        role: AGENT_ROLE[role] ?? "None",
        perCallCap: usd(perCallCap),
        periodCap: usd(periodCap),
        remaining: usd(remaining),
        expiry: Number(expiry),
        merchants: SCOPES[agent].merchants.map(
          (m) => MERCHANT_NAME[m as MerchantRole],
        ),
      };
    }),
  );
  const payees = await Promise.all(
    (["merchant", "merchant2", "rider", "attacker"] as Role[]).map(
      async (role) => {
        const [name, verified, nameSetAt, delivered, refunded] = await read<
          [string, boolean, bigint, number, number]
        >("payees", [addressOf(role)]);
        return {
          role,
          address: addressOf(role),
          name,
          verified,
          nameSetAt: Number(nameSetAt),
          delivered,
          refunded,
        };
      },
    ),
  );
  const balances = await Promise.all(
    (["buyer", "merchant", "merchant2", "rider", "platform"] as Role[]).map(
      async (role) => ({
        role,
        label: ROLE_LABEL[role],
        tusd8: usd(await balanceOf(addressOf(role))),
        gas: formatEther(
          await publicClient.getBalance({ address: addressOf(role) }),
        ),
      }),
    ),
  );
  const settle = logs.filter((l) => l.eventName === "Delivered");
  return {
    network: {
      name: chain.name,
      id: chain.id,
      explorer: isAevum,
      contract: dropSafeAddress(),
    },
    counts: {
      orders: count("OrderPaid"),
      delivered: settle.length,
      refunded: count("Refunded"),
      blocked: blockedAttacks,
      approvalsNeeded: count("ApprovalNeeded"),
      transactions: new Set(logs.map((l) => l.transactionHash)).size,
    },
    agents: agentRows,
    payees,
    balances,
    feed: logs
      .slice(-25)
      .reverse()
      .map((l) => ({
        name: l.eventName,
        hash: l.transactionHash,
        block: String(l.blockNumber),
      })),
  };
}

/** Attacks stopped by the contract since this server started (the red-team page counts them). */
export let blockedAttacks = 0;
export const countBlocked = () => blockedAttacks++;
