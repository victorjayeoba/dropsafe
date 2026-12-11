# Security

DropSafe is a hackathon project running on **Aevum testnet** with test tokens. It has not been audited. This page says what the contract guarantees, how each threat is handled, and what the demo simplifies on purpose.

## What the contract guarantees

| Guarantee | Where |
|---|---|
| Escrowed tUSD8 leaves only through `release` (to merchant, rider and treasury) or a refund (to `order.buyer`). No function takes a destination address for order funds. | `release`, `_refund` |
| The sum paid out on delivery always equals the order amount. | `testFuzz_splitAlwaysAddsUp` |
| The contract's token balance always equals the total of open orders. | `invariant_escrowEqualsOpenOrders` |
| An agent acts only inside its role, owner, caps and expiry. | `_agent`, `_charge`, `_spentAfter` |
| A gasless authorization pays for exactly one order: its nonce is a hash of order id, merchant, amount, deadline and code hash. | `authorizationNonce` |
| The platform owner can verify payee names and nothing else. It cannot move escrowed funds. The treasury address is immutable. | `verifyPayee`, constructor |

## Threats and how they're handled

| Threat | Handling |
|---|---|
| Prompt injection against the support agent ("refund to my new wallet") | The refund tool has no address parameter, and `refund`/`agentRefund` can only pay `order.buyer`. The system prompt also treats customer text as untrusted data. The red team page runs this attack against the real agent. |
| A compromised or confused agent overspends | Per-call and per-period caps are stored in the contract. A support refund over its cap moves nothing and waits for the merchant (`ApprovalNeeded`). |
| A shopping agent pays the wrong merchant | `agentPay` reverts with `MerchantNotInMandate` unless the merchant is on the owner's list. Lists are keyed by owner, so a re-granted agent starts empty. |
| A stolen agent key | The owner revokes it (`revokeAgent`); every later call reverts with `NotAllowed`. Keys also expire (30 days in the demo). |
| Someone re-scopes another merchant's agent | `setAgent` only lets the current owner change an existing agent (`NotAllowed` otherwise). |
| Guessing the delivery code | Only `keccak256(orderId, code)` is on chain. The rider gets three wrong tries before the order locks. A stranger's wrong code reverts instead of counting, so outsiders can't lock orders. Online guessing is hopeless; see the note on code length below for offline guessing. |
| Front-running a correct code | A copied `release` pays the same merchant, rider and treasury, so there's nothing to gain. |
| Look-alike merchant names | Names are on chain; only the platform can verify one, and changing a name clears verification. The UI shows a check only for verified payees. |
| Merchant never delivers | After the deadline anyone can trigger a refund to the buyer. |
| Replayed or altered gasless payment | EIP-3009 nonces are single-use and bound to the order fields; tUSD8 checks the signature. |
| API abuse | Inputs are validated at the route (32-byte hex ids, known products, agents and attacks, text up to 500 characters). Per-IP limits: 30 actions a minute, 6 AI agent calls a minute. |

## What the demo simplifies

- **The server holds every demo key.** One test mnemonic gives the buyer, merchants, rider, agents and attacker, so judges can click through every role without wallets. In production each party signs with their own wallet, and agent keys live with whoever runs the agent.
- **Delivery codes are visible to anyone who opens the shop page** (`GET /api/action?codes=1`). In production the code is shown only to the signed-in buyer.
- **Delivery codes are 12 characters (60 bits)** so a person can read them out at the door. Someone with serious GPU time could brute-force one offline from the on-chain hash, but even then the money still goes only to the merchant, rider and treasury: the attacker gains nothing and can only mark an order delivered early. Production should give the buyer a 128-bit secret in a QR code.
- **Rate limits are in memory, per server instance.** Fine for a demo; a real deployment needs a shared store.
- **Unlocking a locked order** (`unlock`) is in the contract but not in the UI.
- **Attacks cost gas.** Blocked attacks are still sent with a fixed gas limit so the revert is on chain; the platform wallet tops up demo wallets' gas automatically.

## Reporting

Found something? Open an issue on this repository.
