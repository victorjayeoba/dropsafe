import type { Metadata } from "next";
import {
  DocCard,
  DocHero,
  DocSection,
  DocTable,
} from "@/components/landing/Doc";

export const metadata: Metadata = { title: "How it works" };

const STEPS = [
  [
    "1 · Pay",
    "Money goes into escrow",
    "The buyer signs once with EIP-3009, or their shopping agent pays inside its mandate. The platform submits the transaction, so the buyer needs no gas. The signature is bound to this exact order.",
  ],
  [
    "2 · Assign",
    "A rider takes the parcel",
    "The merchant, or a dispatch agent the merchant owns, assigns a rider and their fee. The fee can never exceed what is left after the platform cut.",
  ],
  [
    "3 · Release",
    "Code at the door",
    "The rider enters the buyer's one-time code. The contract stores only its hash. A correct code pays the merchant, the rider and the 1% fee in one transaction.",
  ],
  [
    "4 · Refund",
    "Money goes back to the payer",
    "The merchant can refund any time before delivery, and anyone can after the deadline. There is no destination field: refunds only reach the buyer.",
  ],
];

const ROLES: [string, string][] = [
  [
    "Buyer",
    "Signs one payment. Gets a delivery code. Can never be overcharged.",
  ],
  [
    "Shopping agent",
    "Pays only merchants on the buyer's list, under a per-order and daily cap.",
  ],
  [
    "Merchant",
    "Sees every order in escrow, assigns riders, approves big refunds, revokes agent keys.",
  ],
  [
    "Dispatch agent",
    "Assigns riders for the merchant. It cannot pay or refund anyone.",
  ],
  [
    "Support agent",
    "Refunds small orders by itself, always to the payer. Bigger ones wait for the merchant.",
  ],
  [
    "Rider",
    "Enters the code at the door. Works offline: the code is queued and sent when signal returns.",
  ],
];

const RULES: [string, string][] = [
  [
    "Escrow only leaves two ways",
    "release pays merchant, rider and treasury. A refund pays order.buyer. No function takes a destination for order funds.",
  ],
  [
    "Agent keys live on chain",
    "setAgent stores role, owner, per-call cap, period cap and expiry. Every agent call is checked against them.",
  ],
  [
    "Over the cap means wait",
    "A refund above the support agent's cap moves nothing and emits ApprovalNeeded for the merchant.",
  ],
  [
    "Three wrong codes lock the order",
    "Only the rider's wrong tries count, so strangers cannot lock orders by guessing.",
  ],
  [
    "Names are checked",
    "Merchants register a name. Only the platform can verify it, and renaming clears the check.",
  ],
];

export default function HowItWorks() {
  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <DocHero tag="How it works" title="One order, start to finish">
        DropSafe holds tUSD8 in a smart contract on QDay Aevum until the parcel
        reaches the door. Every step below is a transaction you can open on the
        explorer.
      </DocHero>
      <DocSection title="The flow">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map(([label, title, body]) => (
            <DocCard key={label} label={label} title={title}>
              {body}
            </DocCard>
          ))}
        </div>
      </DocSection>
      <DocSection title="Who can do what">
        <DocTable rows={ROLES} />
      </DocSection>
      <DocSection title="Rules the contract enforces">
        <DocTable rows={RULES} />
      </DocSection>
      <DocSection title="Try it">
        <div className="flex flex-wrap gap-4">
          <a
            href="/shop"
            className="inline-flex items-center text-[#0F0F0F] bg-white hover:bg-white/80 px-6 py-2.5 rounded-[8px] uppercase"
          >
            Place an order
          </a>
          <a
            href="/redteam"
            className="inline-flex items-center text-[#A3A3A3] hover:text-white px-2 py-2.5 uppercase"
          >
            Run the attacks
          </a>
        </div>
      </DocSection>
    </main>
  );
}
