"use client";

import { useState } from "react";
import { act, short, useDropSafe, why, type TxResult } from "@/lib/client";
import { Loading, StatusTag, TxLink } from "@/components/ui";
import { CheckIcon, CrossIcon } from "@/components/Icons";

type Res = TxResult & { error?: string };

export default function Merchant() {
  const { state, error, refresh } = useDropSafe();
  const [busy, setBusy] = useState<string>();
  const [results, setResults] = useState<Record<string, Res>>({});
  if (!state) return <Loading error={error} />;
  const explorer = state.network.explorer;
  const open = state.orders.filter(
    (o) =>
      o.status === "Paid" || o.status === "Assigned" || o.status === "Locked",
  );
  const closed = state.orders
    .filter((o) => o.status === "Delivered" || o.status === "Refunded")
    .slice(0, 8);
  const approvals = state.orders.filter(
    (o) => o.needsApproval && o.status !== "Refunded",
  );

  async function run(
    key: string,
    action: string,
    body: Record<string, unknown>,
  ) {
    setBusy(key);
    const r = await act(action, body);
    setResults((all) => ({ ...all, [key]: r }));
    setBusy(undefined);
    refresh();
  }
  const note = (key: string) => {
    const r = results[key];
    if (!r) return null;
    const ok = r.ok && !r.error;
    return (
      <span className={`result ${ok ? "good" : "bad"}`}>
        {ok ? "Done." : why(r)} <TxLink hash={r.hash} explorer={explorer} />
      </span>
    );
  };

  return (
    <main className="shell">
      <section className="page-head">
        <div>
          <h1>Run the store</h1>
          <p className="lede">
            Northwind Goods and Kite Electronics see every order in escrow.
            Assign a rider yourself or let the dispatch agent do it. Refunds go
            back to whoever paid, whoever presses the button.
          </p>
        </div>
      </section>

      {approvals.length ? (
        <section className="notice warn">
          <strong>Your support agent wants approval</strong>
          {approvals.map((o) => (
            <div className="row-between" key={o.id}>
              <span>
                Refund {Number(o.amount).toFixed(2)} tUSD8 for {o.product} (over
                the agent's 1.50 cap)
              </span>
              <span className="actions">
                <button
                  className="btn small warn"
                  disabled={Boolean(busy)}
                  onClick={() => run(`a-${o.id}`, "refund", { orderId: o.id })}
                >
                  Approve refund
                </button>
                {note(`a-${o.id}`)}
              </span>
            </div>
          ))}
        </section>
      ) : null}

      <section className="card flush">
        <div style={{ padding: "22px 22px 8px" }}>
          <h2>Open orders</h2>
          <p className="sub">
            Money held by the contract until delivery or refund.
          </p>
        </div>
        {open.length ? (
          <div className="table-wrap">
            <table className="data">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Store</th>
                  <th className="right">Amount</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {open.map((o) => (
                  <tr key={o.id}>
                    <td>
                      {o.product}{" "}
                      <span className="fine mono">{short(o.id, 6, 4)}</span>
                      {o.byAgent ? (
                        <div className="fine">via shopping agent</div>
                      ) : null}
                    </td>
                    <td>{o.merchant}</td>
                    <td className="right num">{Number(o.amount).toFixed(2)}</td>
                    <td>
                      <StatusTag status={o.status} />
                    </td>
                    <td>
                      <div className="actions">
                        {o.status === "Paid" ? (
                          <>
                            <button
                              className="btn small"
                              disabled={Boolean(busy)}
                              onClick={() =>
                                run(o.id, "assign", {
                                  orderId: o.id,
                                  by: "merchant",
                                })
                              }
                            >
                              Assign Tomas
                            </button>
                            <button
                              className="btn small secondary"
                              disabled={Boolean(busy)}
                              onClick={() =>
                                run(o.id, "assign", {
                                  orderId: o.id,
                                  by: "dispatch",
                                })
                              }
                            >
                              Ask dispatch agent
                            </button>
                          </>
                        ) : null}
                        <button
                          className="btn small ghost"
                          disabled={Boolean(busy)}
                          onClick={() => run(o.id, "refund", { orderId: o.id })}
                        >
                          Refund
                        </button>
                      </div>
                      {note(o.id)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="empty">No open orders.</p>
        )}
      </section>

      <div className="grid-2">
        <section className="card stack">
          <div>
            <h2>Agent keys</h2>
            <p className="sub">
              Each agent has its own key with limits stored in the contract.
              Revoke one and its next transaction fails on chain.
            </p>
          </div>
          {state.agents.map((a) => (
            <div key={a.key} className="order">
              <div className="order-top">
                <h3>{a.label}</h3>
                <span className={`status ${a.active ? "good" : "bad"}`}>
                  {a.active ? "Active" : "Revoked"}
                </span>
              </div>
              <dl className="kv">
                <dt>Owner</dt>
                <dd>{a.owner}</dd>
                <dt>Can do</dt>
                <dd>
                  {a.role === "Shopper"
                    ? "Pay into escrow"
                    : a.role === "Ops"
                      ? "Refund to the payer"
                      : a.role === "Dispatch"
                        ? "Assign riders"
                        : "Nothing"}
                </dd>
                {Number(a.perCallCap) > 0 ? (
                  <>
                    <dt>Limits</dt>
                    <dd>
                      {a.perCallCap} per call, {a.periodCap} a day,{" "}
                      {a.remaining} left
                    </dd>
                  </>
                ) : null}
                {a.merchants.length ? (
                  <>
                    <dt>Merchants</dt>
                    <dd>{a.merchants.join(", ")}</dd>
                  </>
                ) : null}
              </dl>
              <div className="actions">
                <button
                  className="btn small ghost"
                  disabled={Boolean(busy)}
                  onClick={() =>
                    run(`k-${a.key}`, a.active ? "revoke" : "grant", {
                      agent: a.key,
                    })
                  }
                >
                  {a.active ? "Revoke key" : "Grant key again"}
                </button>
                {note(`k-${a.key}`)}
              </div>
            </div>
          ))}
        </section>

        <section className="stack">
          <section className="card stack">
            <div>
              <h2>Confirmation of payee</h2>
              <p className="sub">
                Names registered on chain. Only the platform can mark one
                verified, and renaming clears it, so a look-alike name never
                shows a check.
              </p>
            </div>
            <table className="data">
              <tbody>
                {state.payees.map((p) => (
                  <tr key={p.role}>
                    <td>
                      <span
                        className="merchant-line"
                        style={{ color: "var(--text)" }}
                      >
                        <span
                          className={p.verified ? "verified" : "result bad"}
                        >
                          {p.verified ? <CheckIcon /> : <CrossIcon />}
                        </span>
                        {p.name || "(no name)"}
                      </span>
                    </td>
                    <td className="fine mono">{short(p.address)}</td>
                    <td className="right fine">
                      {p.delivered} delivered · {p.refunded} refunded
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section className="card">
            <h2>Recently closed</h2>
            {closed.length ? (
              <table className="data">
                <tbody>
                  {closed.map((o) => (
                    <tr key={o.id}>
                      <td>{o.product}</td>
                      <td>
                        <StatusTag status={o.status} />
                      </td>
                      <td className="right num">
                        {Number(o.amount).toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className="empty">Nothing yet.</p>
            )}
          </section>
        </section>
      </div>
    </main>
  );
}
