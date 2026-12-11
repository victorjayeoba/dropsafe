"use client";

import { useCallback, useEffect, useState } from "react";

export type Status =
  "None" | "Paid" | "Assigned" | "Delivered" | "Refunded" | "Locked";

export interface OrderEvent {
  name: string;
  hash: string;
  by?: string;
  block: string;
}

export interface Order {
  id: `0x${string}`;
  buyer: string;
  merchant: string;
  merchantRole?: string;
  rider?: string;
  amount: string;
  riderFee: string;
  deadline: number;
  status: Status;
  wrongTries: number;
  needsApproval: boolean;
  product?: string;
  byAgent: boolean;
  events: OrderEvent[];
  code?: string;
}

export interface AgentInfo {
  key: "shopper" | "ops" | "dispatch";
  label: string;
  address: string;
  owner: string;
  active: boolean;
  role: string;
  perCallCap: string;
  periodCap: string;
  remaining: string;
  expiry: number;
  merchants: string[];
}

export interface Payee {
  role: string;
  address: string;
  name: string;
  verified: boolean;
  nameSetAt: number;
  delivered: number;
  refunded: number;
}

export interface State {
  network: { name: string; id: number; explorer: boolean; contract: string };
  counts: {
    orders: number;
    delivered: number;
    refunded: number;
    blocked: number;
    approvalsNeeded: number;
    transactions: number;
  };
  agents: AgentInfo[];
  payees: Payee[];
  balances: { role: string; label: string; tusd8: string; gas: string }[];
  feed: OrderEvent[];
  orders: Order[];
}

export interface TxResult {
  ok: boolean;
  hash?: string;
  url?: string;
  error?: string;
  message?: string;
  orderId?: string;
}

/** Polls the chain-backed state every few seconds. */
export function useDropSafe(withCodes = false) {
  const [state, setState] = useState<State>();
  const [error, setError] = useState<string>();
  const refresh = useCallback(async () => {
    try {
      const res = await fetch(`/api/action${withCodes ? "?codes=1" : ""}`, {
        cache: "no-store",
      });
      const body = await res.json();
      if (body.error) setError(body.error);
      else {
        setState(body);
        setError(undefined);
      }
    } catch {
      setError("Can't reach the server.");
    }
  }, [withCodes]);
  useEffect(() => {
    refresh();
    const t = setInterval(refresh, 4000);
    return () => clearInterval(t);
  }, [refresh]);
  return { state, error, refresh };
}

export async function act<T = TxResult>(
  action: string,
  body: Record<string, unknown> = {},
): Promise<T & { error?: string }> {
  try {
    const res = await fetch("/api/action", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ action, ...body }),
    });
    return await res.json();
  } catch {
    return { error: "Can't reach the server." } as T & { error?: string };
  }
}

export const explorerTx = (hash: string) =>
  `https://explorer-test.qday.info/tx/${hash}`;
export const short = (v: string, head = 6, tail = 4) =>
  v.length > head + tail + 1 ? `${v.slice(0, head)}…${v.slice(-tail)}` : v;

/** Plain words for the contract's error names, shown wherever a transaction is refused. */
export const WHY: Record<string, string> = {
  MerchantNotInMandate: "That merchant isn't on the buyer's list",
  OverCallCap: "Over the agent's per-order cap",
  OverPeriodCap: "Over the agent's budget for this period",
  AgentExpired: "The agent's key has expired",
  NotAllowed: "This key isn't allowed to do that",
  WrongDeliveryCode: "Wrong delivery code",
  TooEarly: "Only the merchant can refund before the deadline",
  BadStatus: "The order isn't in a state that allows this",
  BadOrder: "The order details are invalid",
};
export const why = (r: { error?: string; message?: string }) =>
  (r.error && WHY[r.error]) || r.message || r.error || "Something went wrong";
