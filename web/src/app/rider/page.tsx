"use client";

import { useEffect, useState } from "react";
import { act, short, useDropSafe, type TxResult } from "@/lib/client";
import { Loading, Result, StatusTag } from "@/components/ui";

const QUEUE = "dropsafe.rider.queue";
type Scan = { orderId: string; code: string };

const readQueue = (): Scan[] => JSON.parse(localStorage.getItem(QUEUE) ?? "[]");
const writeQueue = (q: Scan[]) =>
  localStorage.setItem(QUEUE, JSON.stringify(q));

export default function Rider() {
  const { state, error, refresh } = useDropSafe();
  const [codes, setCodes] = useState<Record<string, string>>({});
  const [results, setResults] = useState<
    Record<string, TxResult & { error?: string }>
  >({});
  const [busy, setBusy] = useState<string>();
  const [queue, setQueue] = useState<Scan[]>([]);
  const [online, setOnline] = useState(true);
  const [last, setLast] = useState<TxResult & { error?: string }>();

  async function submit(scan: Scan) {
    setBusy(scan.orderId);
    const r = await act("release", scan);
    setResults((all) => ({ ...all, [scan.orderId]: r }));
    setLast(r);
    setBusy(undefined);
    refresh();
    return r;
  }

  // Scans made without signal wait in this phone's storage and go out when the connection returns.
  useEffect(() => {
    setQueue(readQueue());
    setOnline(navigator.onLine);
    async function flush() {
      setOnline(true);
      for (const scan of readQueue()) {
        const r = await submit(scan);
        if (r.error === undefined || r.hash)
          writeQueue(readQueue().filter((q) => q.orderId !== scan.orderId));
      }
      setQueue(readQueue());
    }
    const offline = () => setOnline(false);
    window.addEventListener("online", flush);
    window.addEventListener("offline", offline);
    if (navigator.onLine && readQueue().length) flush();
    return () => {
      window.removeEventListener("online", flush);
      window.removeEventListener("offline", offline);
    };
  }, []);

  if (!state) return <Loading error={error} />;
  const mine = state.orders.filter(
    (o) =>
      o.rider === "Rider (Tomas)" &&
      (o.status === "Assigned" || o.status === "Locked"),
  );
  const done = state.orders
    .filter((o) => o.rider === "Rider (Tomas)" && o.status === "Delivered")
    .slice(0, 5);
  const earned = done.reduce((sum, o) => sum + Number(o.riderFee), 0);

  function scan(orderId: string) {
    const code = (codes[orderId] ?? "").trim().toUpperCase();
    if (!code) return;
    if (!navigator.onLine) {
      const q = [
        ...readQueue().filter((s) => s.orderId !== orderId),
        { orderId, code },
      ];
      writeQueue(q);
      setQueue(q);
      return;
    }
    submit({ orderId, code });
  }

  return (
    <main className="shell">
      <section className="page-head">
        <div>
          <h1>Deliver as Tomas</h1>
          <p className="lede">
            At the door, ask for the buyer's code and enter it. A correct code
            pays you and the merchant at once. Three wrong codes lock the order,
            so nobody can guess their way to the money.
          </p>
        </div>
        <span className="pill">
          <span className={`dot ${online ? "" : "bad"}`} />{" "}
          {online ? "Online" : "Offline: scans are saved"}
        </span>
      </section>

      {queue.length ? (
        <p className="queue">
          {queue.length} scan{queue.length > 1 ? "s" : ""} waiting for signal.
          They submit on their own when you're back online.
        </p>
      ) : null}

      <Result
        r={last}
        explorer={state.network.explorer}
        okText="Delivered. Merchant, rider and platform were paid in one transaction."
      />

      <section className="stack">
        <h2>Your deliveries</h2>
        {mine.length ? (
          mine.map((o) => (
            <article className="order" key={o.id}>
              <div className="order-top">
                <h3>
                  {o.product ?? "Parcel"}{" "}
                  <span className="muted" style={{ fontWeight: 400 }}>
                    from {o.merchant}
                  </span>
                </h3>
                <span className="row" style={{ gap: 10, alignItems: "center" }}>
                  <span className="num">
                    You earn {Number(o.riderFee).toFixed(2)} tUSD8
                  </span>
                  <StatusTag status={o.status} />
                </span>
              </div>
              <span className="fine mono">{short(o.id, 10, 6)}</span>
              {o.status === "Assigned" ? (
                <form
                  className="chat"
                  onSubmit={(e) => {
                    e.preventDefault();
                    scan(o.id);
                  }}
                >
                  <div style={{ display: "flex", gap: 8 }}>
                    <input
                      className="field mono"
                      placeholder="XXXX-XXXX-XXXX"
                      aria-label="Delivery code"
                      value={codes[o.id] ?? ""}
                      onChange={(e) =>
                        setCodes({ ...codes, [o.id]: e.target.value })
                      }
                      maxLength={20}
                      autoComplete="off"
                    />
                    <button className="btn" disabled={busy === o.id}>
                      {busy === o.id ? "Checking…" : "Confirm delivery"}
                    </button>
                  </div>
                  {o.wrongTries ? (
                    <span className="fine">{3 - o.wrongTries} tries left</span>
                  ) : null}
                </form>
              ) : (
                <p className="result bad">
                  Locked after three wrong codes. The buyer can unlock it.
                </p>
              )}
              <Result
                r={results[o.id]}
                explorer={state.network.explorer}
                okText="Delivered. The money is split."
              />
            </article>
          ))
        ) : (
          <p className="empty card">
            No deliveries assigned. Assign one from the merchant page.
          </p>
        )}
      </section>

      {done.length ? (
        <section className="card">
          <h2>Recently delivered</h2>
          <p className="sub num">Earned {earned.toFixed(2)} tUSD8 on these.</p>
          <table className="data">
            <tbody>
              {done.map((o) => (
                <tr key={o.id}>
                  <td>{o.product}</td>
                  <td className="right num">
                    {Number(o.riderFee).toFixed(2)} tUSD8
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ) : null}
    </main>
  );
}
