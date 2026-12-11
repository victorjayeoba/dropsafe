import type { Metadata } from "next";
import { DocHero, DocSection, DocTable } from "@/components/landing/Doc";

export const metadata: Metadata = { title: "Security" };

const GUARANTEES: [string, string][] = [
  [
    "Funds only go where the order says",
    "Escrowed tUSD8 leaves through release (merchant, rider, treasury) or a refund to order.buyer. Nothing else can move it.",
  ],
  [
    "Payouts always add up",
    "The delivery split always equals the order amount, checked by a fuzz test.",
  ],
  [
    "Escrow is always backed",
    "The contract's balance always equals the total of open orders, checked by an invariant test.",
  ],
  [
    "Agents stay in their lane",
    "Every agent call is checked for role, owner, caps and expiry.",
  ],
  [
    "One signature, one order",
    "A gasless authorization's nonce is a hash of the order id, merchant, amount, deadline and code hash.",
  ],
  [
    "The platform can't take funds",
    "The owner can verify payee names and nothing else. The treasury address is fixed at deploy.",
  ],
];

const THREATS: [string, string][] = [
  [
    "Prompt injection on the support agent",
    "The refund tool has no address field and refunds only pay order.buyer. Customer text is treated as untrusted data.",
  ],
  [
    "An agent overspends",
    "Per-call and per-period caps live in the contract. Over the cap, nothing moves until the merchant approves.",
  ],
  [
    "Paying the wrong merchant",
    "agentPay reverts with MerchantNotInMandate unless the merchant is on the owner's list.",
  ],
  [
    "A stolen agent key",
    "The owner revokes it and every later call reverts with NotAllowed. Keys also expire.",
  ],
  [
    "Guessing the delivery code",
    "Only the code's hash is on chain. The rider gets three tries before the order locks.",
  ],
  [
    "Look-alike merchant names",
    "Only verified names get a check at checkout, and renaming clears verification.",
  ],
  [
    "The merchant never delivers",
    "After the deadline anyone can trigger a refund to the buyer.",
  ],
];

const SIMPLIFIED: [string, string][] = [
  [
    "The server holds the demo keys",
    "So judges can click through every role without wallets. In production each party signs with their own wallet.",
  ],
  [
    "Delivery codes are visible in the demo",
    "In production the code is shown only to the signed-in buyer.",
  ],
  [
    "Codes are 12 characters",
    "Easy to read out at the door. Production should use a 128-bit secret in a QR code.",
  ],
  [
    "Rate limits are in memory",
    "Fine for a demo. A real deployment needs a shared store.",
  ],
  [
    "Not audited",
    "This is a hackathon project on Aevum testnet with test tokens.",
  ],
];

export default function Security() {
  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <DocHero tag="Security" title="What the contract guarantees">
        The rules that protect the money live in the contract, not in the AI.
        Here is what holds, how each threat is handled, and what the demo
        simplifies on purpose.
      </DocHero>
      <DocSection title="Guarantees">
        <DocTable rows={GUARANTEES} />
      </DocSection>
      <DocSection title="Threats">
        <DocTable rows={THREATS} />
      </DocSection>
      <DocSection title="Demo simplifications">
        <DocTable rows={SIMPLIFIED} />
      </DocSection>
    </main>
  );
}
