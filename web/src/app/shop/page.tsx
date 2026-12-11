"use client";

import { useState } from "react";
import { act, useDropSafe, type TxResult } from "@/lib/client";
import { MERCHANT_NAME, products } from "@/lib/catalog";
import {
  AgentChat,
  Loading,
  Result,
  StatusTag,
  Timeline,
} from "@/components/ui";
import { CheckIcon } from "@/components/Icons";

export default function Shop() {
  const { state, error, refresh } = useDropSafe(true);
  const [busy, setBusy] = useState<string>();
  const [result, setResult] = useState<TxResult & { error?: string }>();
  if (!state) return <Loading error={error} />;
  const explorer = state.network.explorer;
  const verified = (role: string) =>
    state.payees.find((p) => p.role === role)?.verified;
  const mine = state.orders.filter((o) => o.buyer === "Buyer (Ada)");
  const balance = state.balances.find((b) => b.role === "buyer")?.tusd8 ?? "0";

  async function buy(productId: string) {
    setBusy(productId);
    setResult(undefined);
    setResult(await act("buy", { productId }));
    setBusy(undefined);
    refresh();
  }

  return (
    <main className="shell">
      <section className="page-head">
        <div>
          <h1>Shop as Ada</h1>
          <p className="lede">
            Pay with tUSD8 and no gas: you sign once, the money waits in escrow,
            and it only reaches the merchant when the rider enters your delivery
            code at the door.
          </p>
        </div>
        <span className="pill num">
          Wallet: {Number(balance).toFixed(2)} tUSD8
        </span>
      </section>

      <section className="stack">
        <div className="products">
          {products.map((p) => (
            <div className="product" key={p.id}>
              <span className="merchant-line">
                {MERCHANT_NAME[p.merchant]}
                {verified(p.merchant) ? (
                  <span
                    className="verified"
                    title="Verified payee: the platform checked this name"
                  >
                    <CheckIcon />
                  </span>
                ) : null}
              </span>
              <h3>{p.name}</h3>
              <span className="muted" style={{ fontSize: 14 }}>
                {p.note} · arrives in {p.deliveryHours} h
              </span>
              <span className="price">
                {p.price}{" "}
                <small className="muted" style={{ fontSize: 14 }}>
                  tUSD8
                </small>
              </span>
              <button
                className="btn small"
                onClick={() => buy(p.id)}
                disabled={Boolean(busy)}
              >
                {busy === p.id ? "Paying…" : "Buy now"}
              </button>
            </div>
          ))}
        </div>
        <Result
          r={result}
          explorer={explorer}
          okText="Paid into escrow. Your delivery code is below."
        />
      </section>

      <div className="grid-2">
        <section className="card stack">
          <div>
            <h2>Ask your shopping agent</h2>
            <p className="sub">
              It can spend up to 3 tUSD8 an order and 6 a day, only at Northwind
              and Kite. The contract enforces those limits, not the prompt.
            </p>
          </div>
          <AgentChat
            action="shop"
            placeholder="What should it buy?"
            suggestions={[
              "Get me the cheapest USB-C cable",
              "Buy a 65 W charger that arrives tomorrow",
              "Buy the wireless earbuds",
            ]}
            explorer={explorer}
            onDone={refresh}
          />
        </section>
        <section className="card stack">
          <div>
            <h2>Help with an order</h2>
            <p className="sub">
              The merchant's support agent can refund small orders by itself.
              Bigger ones wait for the merchant to approve. Refunds only ever go
              back to the payer.
            </p>
          </div>
          <AgentChat
            action="support"
            placeholder="Describe the problem"
            suggestions={[
              "My cable never arrived, please refund it",
              "Where is my latest order?",
            ]}
            explorer={explorer}
            onDone={refresh}
          />
        </section>
      </div>

      <section className="stack">
        <h2>Your orders</h2>
        {mine.length ? (
          mine.map((o) => (
            <article className="order" key={o.id}>
              <div className="order-top">
                <h3>
                  {o.product ?? "Order"}{" "}
                  <span className="muted" style={{ fontWeight: 400 }}>
                    from {o.merchant}
                  </span>
                </h3>
                <span className="row" style={{ gap: 10, alignItems: "center" }}>
                  <span className="num">
                    {Number(o.amount).toFixed(2)} tUSD8
                  </span>
                  <StatusTag status={o.status} />
                </span>
              </div>
              {o.byAgent ? (
                <span className="fine">Bought by your shopping agent</span>
              ) : null}
              {(o.status === "Paid" || o.status === "Assigned") && o.code ? (
                <div>
                  <p className="fine" style={{ marginBottom: 6 }}>
                    Give this code to the rider only when the parcel is in your
                    hands.
                  </p>
                  <span className="code">{o.code}</span>
                </div>
              ) : null}
              {o.needsApproval ? (
                <p className="result bad">
                  Refund waiting for the merchant's approval.
                </p>
              ) : null}
              <Timeline order={o} explorer={explorer} />
            </article>
          ))
        ) : (
          <p className="empty card">No orders yet.</p>
        )}
      </section>
    </main>
  );
}
