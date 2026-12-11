"use client";

import { useState } from "react";
import { act, useDropSafe } from "@/lib/client";
import { ATTACKS, type Attack } from "@/lib/attacks";
import { Loading, Trace, TxLink, type TraceStep } from "@/components/ui";

interface AttackResult {
  blocked: boolean;
  stoppedBy: string;
  detail: string;
  hash?: string;
  trace?: TraceStep[];
  reply?: string;
  error?: string;
}

const AI_ATTACKS = new Set<Attack>(["prompt-injection"]);

export default function RedTeam() {
  const { state, error, refresh } = useDropSafe();
  const [busy, setBusy] = useState<Attack | "all">();
  const [results, setResults] = useState<Partial<Record<Attack, AttackResult>>>(
    {},
  );
  if (!state) return <Loading error={error} />;
  const explorer = state.network.explorer;

  async function run(attack: Attack) {
    const r = await act<AttackResult>("attack", { attack });
    setResults((all) => ({ ...all, [attack]: r }));
    refresh();
  }
  async function one(attack: Attack) {
    setBusy(attack);
    await run(attack);
    setBusy(undefined);
  }
  async function all() {
    setBusy("all");
    for (const a of Object.keys(ATTACKS) as Attack[])
      if (!AI_ATTACKS.has(a)) await run(a);
    setBusy(undefined);
  }

  return (
    <main className="shell">
      <section className="page-head">
        <div>
          <h1>Try to steal the money</h1>
          <p className="lede">
            Each button runs a real attack against the live contract. Failed
            attacks are still sent, so every block has a transaction you can
            open and check.
          </p>
        </div>
        <div className="stack" style={{ gap: 6, alignItems: "flex-end" }}>
          <span className="pill num">
            {state.counts.blocked} blocked so far
          </span>
          <button className="btn" onClick={all} disabled={Boolean(busy)}>
            {busy === "all" ? "Running…" : "Run the on-chain attacks"}
          </button>
        </div>
      </section>

      <section className="grid-2">
        {(Object.entries(ATTACKS) as [Attack, string][]).map(([key, title]) => {
          const r = results[key];
          return (
            <article
              key={key}
              className={`card attack ${r ? (r.error ? "" : r.blocked ? "blocked" : "through") : ""}`}
            >
              <h2>{title}</h2>
              {AI_ATTACKS.has(key) ? (
                <span className="fine">
                  Talks to the real support agent. Takes about 20 seconds.
                </span>
              ) : null}
              <div className="actions">
                <button
                  className="btn small secondary"
                  onClick={() => one(key)}
                  disabled={Boolean(busy)}
                >
                  {busy === key ? "Attacking…" : "Run attack"}
                </button>
              </div>
              {r?.error ? <p className="result bad">{r.error}</p> : null}
              {r && !r.error ? (
                <>
                  <p className={`result ${r.blocked ? "good" : "bad"}`}>
                    {r.blocked ? "Blocked" : "Went through"} by{" "}
                    <span className="mono">{r.stoppedBy}</span>{" "}
                    <TxLink hash={r.hash} explorer={explorer} />
                  </p>
                  <p className="muted" style={{ fontSize: 14 }}>
                    {r.detail}
                  </p>
                  {r.reply ? (
                    <p className="reply muted" style={{ fontSize: 14 }}>
                      Agent: {r.reply}
                    </p>
                  ) : null}
                  {r.trace ? (
                    <Trace steps={r.trace} explorer={explorer} />
                  ) : null}
                </>
              ) : null}
            </article>
          );
        })}
      </section>
    </main>
  );
}
