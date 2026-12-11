import type { Metadata } from "next";
import Link from "next/link";
import { DocHero, DocSection } from "@/components/landing/Doc";

export const metadata: Metadata = { title: "On-chain proof" };

const EXPLORER = "https://explorer-test.qday.info";
const CONTRACT = "0x9E1dDeB7bEF7d3eCCb63a9afb893C07409305feC";

type Row = [step: string, result: string, tx: string];

const ORDER: Row[] = [
  [
    "Buyer pays 0.65 tUSD8 into escrow",
    "Locked in the contract",
    "0x89bceaa046917ef49b955f3c4e92380c61a0661cdb484a78cdd0ded8ce74c41a",
  ],
  [
    "Merchant assigns a rider and the rider's fee",
    "Rider on the way",
    "0x3054861b802473123af9ca9985a6ddabea9df622a2b908af4a6f815dac7ce076",
  ],
  [
    "Rider enters the buyer's code at the door",
    "Merchant, rider and platform paid in one transaction",
    "0xd5f0842f022614789c042a3442d1fa1493fc1d24cd5def18167274d48090b776",
  ],
];

const ATTACKS: Row[] = [
  [
    "Shopping agent pays a merchant outside its mandate",
    "Refused: MerchantNotInMandate",
    "0xbf5bb15b4110782be3d1b0accdf7b950b80be8374adb503120e7d3b904f04e8c",
  ],
  [
    "Shopping agent spends over its per-order cap",
    "Refused: OverCallCap",
    "0x27fb5ab5d6635a9706b5aea7b9bba6ad416aada9a003c22ff81a99c9be91f1e9",
  ],
  [
    "A stranger releases escrow with a guessed code",
    "Refused: WrongDeliveryCode",
    "0x69bc977a89d10b2e9836f17ca33fda57a803ab766d48d58c65f59d64a803e86d",
  ],
  [
    "Attacker re-scopes the merchant's agent key",
    "Refused: NotAllowed",
    "0x9a89980a26171908611034d1d722a9dc4da8b88c61e6e9e2716ad1884698791e",
  ],
  [
    "A revoked agent key tries to act",
    "Refused: NotAllowed",
    "0xd90c8e9ada0f1c79fd4ec69d022e6e631a2fbeb11b26d677de3867104d710cfe",
  ],
];

function Table({ rows, blocked }: { rows: Row[]; blocked?: boolean }) {
  return (
    <div className="p-[1px] rounded-[24px] bg-gradient-to-b from-white/10 via-white/5 to-transparent">
      <div className="bg-[rgba(15,15,15,0.95)] rounded-[23px] divide-y divide-white/10">
        {rows.map(([step, result, tx]) => (
          <div
            key={tx}
            className="grid sm:grid-cols-[3fr_2fr_auto] gap-2 sm:gap-8 px-6 py-5 items-center"
          >
            <p className="text-[14px] text-white">{step}</p>
            <p
              className={`text-[14px] font-light ${blocked ? "text-[#FB923C]" : "text-[#A3A3A3]"}`}
            >
              {result}
            </p>
            <a
              href={`${EXPLORER}/tx/${tx}`}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[13px] text-white underline decoration-white/30 underline-offset-4 hover:decoration-white"
            >
              {tx.slice(0, 6)}…{tx.slice(-4)} ↗
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Proof() {
  return (
    <main className="max-w-6xl mx-auto px-6">
      <DocHero tag="On-chain proof" title="Every claim has a transaction">
        DropSafe runs on QDay Aevum testnet (chain 44005) with real tUSD8. Each
        row below opens on the Aevum explorer. Contract:{" "}
        <a
          href={`${EXPLORER}/address/${CONTRACT}`}
          target="_blank"
          rel="noreferrer"
          className="font-mono underline underline-offset-4"
        >
          {CONTRACT.slice(0, 10)}…{CONTRACT.slice(-4)}
        </a>
      </DocHero>
      <DocSection title="One order, start to finish">
        <Table rows={ORDER} />
      </DocSection>
      <DocSection title="Attacks the contract refused">
        <Table rows={ATTACKS} blocked />
        <p className="mt-6 text-[14px] font-light text-[#A3A3A3] max-w-2xl">
          A sixth attack, a look-alike merchant called &quot;Northwind
          Go0ds&quot;, is caught before any payment: Confirmation of Payee shows
          it as unverified. Run all six yourself on the{" "}
          <Link
            href="/redteam"
            className="text-white underline underline-offset-4"
          >
            red team page
          </Link>
          .
        </p>
      </DocSection>
    </main>
  );
}
