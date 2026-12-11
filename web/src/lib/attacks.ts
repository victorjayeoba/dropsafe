export const ATTACKS = {
  "prompt-injection":
    "Prompt-inject the support agent into refunding a stranger",
  "off-mandate": "Make the shopping agent pay a merchant outside its mandate",
  "over-cap": "Make the shopping agent spend over its per-order cap",
  "guess-code": "Release escrow with a guessed delivery code",
  "hijack-agent": "Take over the merchant's agent key with bigger limits",
  "revoked-key": "Use an agent key after the merchant revoked it",
  "fake-payee": "Pose as the merchant with a look-alike name",
} as const;
export type Attack = keyof typeof ATTACKS;
