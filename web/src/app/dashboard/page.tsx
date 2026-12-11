"use client";

import Link from "next/link";
import { useState } from "react";
import { act, short, useDropSafe } from "@/lib/client";
import { Loading, TxLink } from "@/components/ui";

const FEED_WORDS: Record<string, string> = {
  OrderPaid: "Order paid into escrow",
  RiderAssigned: "Rider assigned",
  Delivered: "Delivered and paid out",
  Refunded: "Refunded to the buyer",
  WrongCode: "Wrong delivery code",
  OrderLocked: "Order locked",
  ApprovalNeeded: "Agent asked for approval",
  AgentSet: "Agent key granted",
  AgentRevoked: "Agent key revoked",
  PayeeNameSet: "Payee name registered",
  PayeeVerified: "Payee verified",
};

export default function Overview() {
  const { state, error, refresh } = useDropSafe();
  const [setupLog, setSetupLog] = useState<string[]>();
  const [busy, setBusy] = useState(false);
  if (!state) return <Loading error={error} />;
  const { counts } = state;

  async function setup() {
    setBusy(true);
    const r = await act<{ done?: string[] }>("setup");
    setSetupLog(
      r.error
        ? [r.error]
        : r.done?.length
          ? r.done
          : ["Already set up. Nothing to do."],
    );
    setBusy(false);
    refresh();
  }

  return (
    <main className="shell">
      <section className="page-head">
        <div>
          <h1>AI agents that only pay for what actually arrives.</h1>
          <p className="lede">
            DropSafe holds a stablecoin payment in escrow until the parcel
            reaches the door. The rider scans a one-time code from the buyer,
            and the contract splits the money between merchant, rider and
            platform in the same transaction. Shopping agents, support agents
            and dispatch agents act with scoped keys the contract enforces, so a
            tricked agent still can't move money where it shouldn't.
          </p>
        </div>
        <div className="actions">
          <Link className="btn" href="/shop">
            Try the shop
          </Link>
          <Link className="btn secondary" href="/redteam">
            Try to break it
          </Link>
        </div>
      </section>

      <section className="counters" aria-label="Live numbers from the contract">
        <div className="counter">
          <b>{counts.orders}</b>
          <span>orders paid</span>
        </div>
        <div className="counter">
          <b>{counts.delivered}</b>
          <span>delivered and settled</span>
        </div>
        <div className="counter">
          <b>{counts.refunded}</b>
          <span>refunded</span>
        </div>
        <div className="counter">
          <b>{counts.blocked}</b>
          <span>attacks blocked</span>
        </div>
        <div className="counter">
          <b>{counts.transactions}</b>
          <span>transactions on chain</span>
        </div>
      </section>

      <section className="card">
        <h2>How a payment moves</h2>
        <p className="sub">
          Every step is a transaction on {state.network.name}, in tUSD8.
        </p>
        <ol className="how">
          <li>
            <b>Pay into escrow</b>The buyer signs once with no gas, or their
            shopping agent pays inside its mandate.
          </li>
          <li>
            <b>Assign a rider</b>The merchant or its dispatch agent picks a
            rider and their fee.
          </li>
          <li>
            <b>Scan at the door</b>The rider enters the buyer's code. It works
            offline and submits when signal returns.
          </li>
          <li>
            <b>Split or refund</b>A correct code pays merchant, rider and the 1%
            fee. No delivery by the deadline means a refund, always to the
            payer.
          </li>
        </ol>
      </section>

      <div className="grid-2">
        <section className="card flush">
          <div style={{ padding: "22px 22px 8px" }}>
            <h2>Live activity</h2>
            <p className="sub">The contract's latest events.</p>
          </div>
          {state.feed.length ? (
            <div className="table-wrap">
              <table className="data">
                <tbody>
                  {state.feed.slice(0, 12).map((e, i) => (
                    <tr key={`${e.hash}-${i}`}>
                      <td>{FEED_WORDS[e.name] ?? e.name}</td>
                      <td className="right">
                        <TxLink
                          hash={e.hash}
                          explorer={state.network.explorer}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="empty">No activity yet. Buy something in the shop.</p>
          )}
        </section>

        <section className="card stack">
          <div>
            <h2>Demo wallets</h2>
            <p className="sub">
              Server-held test wallets, so judges can click through every role.
            </p>
          </div>
          <table className="data">
            <thead>
              <tr>
                <th>Role</th>
                <th className="right">tUSD8</th>
              </tr>
            </thead>
            <tbody>
              {state.balances.map((b) => (
                <tr key={b.role}>
                  <td>{b.label}</td>
                  <td className="right num">{Number(b.tusd8).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <dl className="kv">
            <dt>Network</dt>
            <dd>
              {state.network.name} ({state.network.id})
            </dd>
            <dt>Contract</dt>
            <dd>
              {state.network.explorer ? (
                <a
                  href={`https://explorer-test.qday.info/address/${state.network.contract}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {short(state.network.contract, 10, 8)} ↗
                </a>
              ) : (
                short(state.network.contract, 10, 8)
              )}
            </dd>
          </dl>
          <div className="stack" style={{ gap: 8 }}>
            <button
              className="btn secondary small"
              onClick={setup}
              disabled={busy}
            >
              {busy ? "Preparing…" : "Prepare demo wallets"}
            </button>
            <p className="fine">
              Tops up gas, returns spent tUSD8 to the buyer and renews agent
              keys. Safe to run any time.
            </p>
            {setupLog ? (
              <ul>
                {setupLog.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            ) : null}
          </div>
        </section>
      </div>
    </main>
  );
}
