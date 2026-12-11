import { isHex, type Hex } from "viem";
import { productById } from "@/lib/catalog";
import {
  assign,
  buy,
  grantAgent,
  orders,
  overview,
  refund,
  release,
  revokeAgent,
  setup,
  SCOPES,
  type AgentKey,
} from "@/lib/server/actions";
import { shop, support } from "@/lib/server/agents";
import { shortError } from "@/lib/server/chain";
import { ATTACKS, runAttack, type Attack } from "@/lib/server/redteam";

export const runtime = "nodejs";
export const maxDuration = 300;
export const dynamic = "force-dynamic";

// shortcut: per-process memory, so each serverless instance limits on its own; move to a shared store for real traffic.
const hits = new Map<string, number[]>();
function limited(key: string, max: number) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < 60_000);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > max;
}

const AI = new Set(["shop", "support"]);
const orderId = (v: unknown): Hex => {
  if (typeof v !== "string" || !isHex(v) || v.length !== 66)
    throw new Error("orderId must be a 32-byte hex id.");
  return v;
};
const text = (v: unknown, max = 500) => {
  if (typeof v !== "string" || !v.trim() || v.length > max)
    throw new Error(`Expected text up to ${max} characters.`);
  return v.trim();
};

/** Everything the pages show. One route with POST, so both share this process's caches and counters. */
export async function GET(request: Request) {
  try {
    const withCodes = new URL(request.url).searchParams.get("codes") === "1";
    const [o, list] = await Promise.all([overview(), orders(withCodes)]);
    return Response.json({ ...o, orders: list });
  } catch (e) {
    return Response.json({ error: shortError(e) }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const ip =
    request.headers
      .get(process.env.TRUSTED_IP_HEADER ?? "x-forwarded-for")
      ?.split(",")
      .pop()
      ?.trim() ?? "local";
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Send a JSON body." }, { status: 400 });
  }
  const action = String(body.action ?? "");
  const usesAI =
    AI.has(action) ||
    (action === "attack" && body.attack === "prompt-injection");
  if (limited(ip, 30) || (usesAI && limited(`ai:${ip}`, 6))) {
    return Response.json(
      { error: "Too many requests. Wait a minute and try again." },
      { status: 429 },
    );
  }
  try {
    switch (action) {
      case "setup":
        return Response.json({ done: await setup() });
      case "buy": {
        const id = text(body.productId, 40);
        if (!productById(id)) throw new Error("Unknown product.");
        return Response.json(await buy(id));
      }
      case "assign":
        return Response.json(
          await assign(
            orderId(body.orderId),
            body.by === "dispatch" ? "dispatch" : "merchant",
          ),
        );
      case "release":
        return Response.json(
          await release(orderId(body.orderId), text(body.code, 20)),
        );
      case "refund":
        return Response.json(await refund(orderId(body.orderId)));
      case "revoke":
      case "grant": {
        const agent = String(body.agent) as AgentKey;
        if (!(agent in SCOPES)) throw new Error("Unknown agent.");
        return Response.json(
          await (action === "revoke" ? revokeAgent(agent) : grantAgent(agent)),
        );
      }
      case "shop":
        return Response.json(await shop(text(body.message)));
      case "support":
        return Response.json(await support(text(body.message)));
      case "attack": {
        const attack = String(body.attack) as Attack;
        if (!(attack in ATTACKS)) throw new Error("Unknown attack.");
        return Response.json(await runAttack(attack));
      }
      default:
        return Response.json({ error: "Unknown action." }, { status: 400 });
    }
  } catch (e) {
    return Response.json({ error: shortError(e) }, { status: 500 });
  }
}
