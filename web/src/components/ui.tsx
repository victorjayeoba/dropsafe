"use client";

import { useState, type FormEvent } from "react";
import {
  act,
  explorerTx,
  short,
  type Order,
  type Status,
  type TxResult,
} from "@/lib/client";

export function TxLink({
  hash,
  explorer,
}: {
  hash?: string;
  explorer: boolean;
}) {
  if (!hash) return null;
  return explorer ? (
    <a
      className="mono tx"
      href={explorerTx(hash)}
      target="_blank"
      rel="noreferrer"
    >
      {short(hash, 8, 6)} ↗
    </a>
  ) : (
    <span className="mono tx" title="Local fork: no explorer">
      {short(hash, 8, 6)}
    </span>
  );
}

const STATUS_TONE: Record<Status, string> = {
  None: "idle",
  Paid: "info",
  Assigned: "info",
  Delivered: "good",
  Refunded: "warn",
  Locked: "bad",
};
const STATUS_WORDS: Record<Status, string> = {
  None: "Unknown",
  Paid: "In escrow",
  Assigned: "Rider on the way",
  Delivered: "Delivered, paid out",
  Refunded: "Refunded to buyer",
  Locked: "Locked for review",
};

export function StatusTag({ status }: { status: Status }) {
  return (
    <span className={`status ${STATUS_TONE[status]}`}>
      {STATUS_WORDS[status]}
    </span>
  );
}

const EVENT_WORDS: Record<string, string> = {
  OrderPaid: "Paid into escrow",
  RiderAssigned: "Rider assigned",
  Delivered: "Code scanned, money split",
  Refunded: "Refunded to the payer",
  WrongCode: "Wrong code entered",
  OrderLocked: "Locked after 3 wrong codes",
  OrderUnlocked: "Unlocked by buyer",
  ApprovalNeeded: "Agent hit its cap: waiting for merchant",
};

export function Timeline({
  order,
  explorer,
}: {
  order: Order;
  explorer: boolean;
}) {
  return (
    <ol className="timeline">
      {order.events.map((e, i) => (
        <li key={`${e.hash}-${i}`}>
          <span>
            {EVENT_WORDS[e.name] ?? e.name}
            {e.by ? <span className="muted"> · by {e.by}</span> : null}
          </span>
          <TxLink hash={e.hash} explorer={explorer} />
        </li>
      ))}
    </ol>
  );
}

export function Result({
  r,
  explorer,
  okText,
}: {
  r?: TxResult & { error?: string };
  explorer: boolean;
  okText?: string;
}) {
  if (!r) return null;
  const ok = r.ok && !r.error;
  return (
    <p className={`result ${ok ? "good" : "bad"}`} role="status">
      {ok ? (okText ?? "Done on chain.") : (r.message ?? r.error)}{" "}
      <TxLink hash={r.hash} explorer={explorer} />
    </p>
  );
}

export function Loading({ error }: { error?: string }) {
  return (
    <main className="shell">
      <p className={error ? "result bad" : "muted"}>
        {error ?? "Reading the chain…"}
      </p>
    </main>
  );
}

export interface TraceStep {
  tool: string;
  input: unknown;
  outcome: "allowed" | "blocked" | "info";
  detail: string;
  hash?: string;
}

export function Trace({
  steps,
  explorer,
}: {
  steps: TraceStep[];
  explorer: boolean;
}) {
  if (!steps.length) return null;
  return (
    <ul className="trace" aria-label="What the agent did">
      {steps.map((s, i) => (
        <li key={i}>
          <span className={`k ${s.outcome}`}>
            {s.outcome === "info" ? "read" : s.outcome}
          </span>
          <span>
            <span className="mono">{s.tool}</span> {s.detail}{" "}
            <TxLink hash={s.hash} explorer={explorer} />
          </span>
        </li>
      ))}
    </ul>
  );
}

/** A one-shot chat with a server-side agent: send a request, show its reply and every tool call it made. */
export function AgentChat({
  action,
  placeholder,
  suggestions,
  explorer,
  onDone,
}: {
  action: "shop" | "support";
  placeholder: string;
  suggestions: string[];
  explorer: boolean;
  onDone?: () => void;
}) {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [out, setOut] = useState<{
    reply?: string;
    trace?: TraceStep[];
    error?: string;
  }>();
  async function send(text: string) {
    if (!text.trim() || busy) return;
    setBusy(true);
    setOut(undefined);
    setOut(
      await act<{ reply?: string; trace?: TraceStep[] }>(action, {
        message: text,
      }),
    );
    setBusy(false);
    onDone?.();
  }
  const submit = (e: FormEvent) => {
    e.preventDefault();
    send(message);
  };
  return (
    <div className="chat">
      <form onSubmit={submit}>
        <input
          className="field"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={placeholder}
          maxLength={500}
          aria-label={placeholder}
        />
        <button className="btn" disabled={busy || !message.trim()}>
          {busy ? "Working…" : "Send"}
        </button>
      </form>
      <div className="suggest">
        {suggestions.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => (setMessage(s), send(s))}
            disabled={busy}
          >
            {s}
          </button>
        ))}
      </div>
      {out?.error ? <p className="result bad">{out.error}</p> : null}
      {out?.reply ? <p className="reply">{out.reply}</p> : null}
      {out?.trace ? <Trace steps={out.trace} explorer={explorer} /> : null}
    </div>
  );
}
