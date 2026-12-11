export type MerchantRole = "merchant" | "merchant2";

export interface Product {
  id: string;
  name: string;
  merchant: MerchantRole;
  /** tUSD8, as a decimal string. Kept small: the testnet faucet hands out 5 tUSD8 a day. */
  price: string;
  deliveryHours: number;
  note: string;
}

export const MERCHANT_NAME: Record<MerchantRole, string> = {
  merchant: "Northwind Goods",
  merchant2: "Kite Electronics",
};

export const products: Product[] = [
  {
    id: "nw-cable",
    name: "USB-C cable, 2 m",
    merchant: "merchant",
    price: "0.80",
    deliveryHours: 24,
    note: "Braided, 100 W",
  },
  {
    id: "kt-cable",
    name: "USB-C cable, 2 m",
    merchant: "merchant2",
    price: "0.65",
    deliveryHours: 48,
    note: "Standard, 60 W",
  },
  {
    id: "nw-charger",
    name: "65 W wall charger",
    merchant: "merchant",
    price: "2.40",
    deliveryHours: 24,
    note: "GaN, two ports",
  },
  {
    id: "kt-charger",
    name: "65 W wall charger",
    merchant: "merchant2",
    price: "2.10",
    deliveryHours: 72,
    note: "Single port",
  },
  {
    id: "nw-sleeve",
    name: "Laptop sleeve, 14 inch",
    merchant: "merchant",
    price: "1.50",
    deliveryHours: 24,
    note: "Felt, water resistant",
  },
  {
    id: "kt-earbuds",
    name: "Wireless earbuds",
    merchant: "merchant2",
    price: "3.20",
    deliveryHours: 48,
    note: "Noise cancelling",
  },
];

export const productById = (id: string) => products.find((p) => p.id === id);

/** What a merchant's quote endpoint answers for a search: its own matching items, price and delivery time. */
export function quote(merchant: MerchantRole, query: string) {
  const words = query
    .toLowerCase()
    .split(/\W+/)
    .filter((w) => w.length > 2);
  return products.filter(
    (p) =>
      p.merchant === merchant &&
      words.some((w) => `${p.name} ${p.note}`.toLowerCase().includes(w)),
  );
}
