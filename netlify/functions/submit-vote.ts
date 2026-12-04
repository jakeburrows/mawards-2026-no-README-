import { getStore } from "@netlify/blobs";
import type { Config, Context } from "@netlify/functions";

type VotePayload = {
  password?: string;
  voterId?: string;
  votes?: Record<string, string>;
  shoutouts?: { personId: string; note: string }[];
  lang?: string;
};

const CATEGORY_IDS = [
  "rookie",
  "most-improved",
  "client-excellence",
  "emerging-leader",
  "sidekick",
  "culture-captain",
  "whph",
  "ai-innovator",
  "fashionista-women",
  "fashionista-men",
  "office-contribution",
  "unsung-hero",
] as const;

const CLOSES_AT = Date.parse("2026-12-11T23:59:59+09:00");

function json(status: number, body: unknown) {
  return Response.json(body, { status });
}

export default async (req: Request, _context: Context) => {
  if (req.method !== "POST") {
    return json(405, { error: "Method not allowed" });
  }

  if (Date.now() > CLOSES_AT) {
    return json(403, { error: "Voting is closed" });
  }

  let body: VotePayload;
  try {
    body = (await req.json()) as VotePayload;
  } catch {
    return json(400, { error: "Invalid JSON" });
  }

  const expected =
    Netlify.env.get("VOTE_PASSWORD") ?? "MoroEnereResp";
  if (!body.password || body.password !== expected) {
    return json(401, { error: "Bad password" });
  }

  const voterId = body.voterId?.trim();
  if (!voterId) {
    return json(400, { error: "Missing voter" });
  }

  const votes = body.votes ?? {};
  for (const id of CATEGORY_IDS) {
    const nominee = votes[id];
    if (!nominee || typeof nominee !== "string") {
      return json(400, { error: `Missing vote for ${id}` });
    }
    if (nominee === voterId) {
      return json(400, { error: "Self-vote not allowed" });
    }
  }

  const shoutouts = Array.isArray(body.shoutouts)
    ? body.shoutouts
        .filter((s) => s?.personId && s.personId !== voterId)
        .slice(0, 3)
        .map((s) => ({
          personId: String(s.personId),
          note: String(s.note ?? "").slice(0, 280),
        }))
    : [];

  const store = getStore({ name: "mawards-votes", consistency: "strong" });
  const key = `vote-${Date.now()}-${crypto.randomUUID()}`;
  const record = {
    submittedAt: new Date().toISOString(),
    voterId,
    votes,
    shoutouts,
    lang: body.lang === "jp" ? "jp" : "en",
  };

  await store.setJSON(key, record, {
    metadata: { voterId, submittedAt: record.submittedAt },
  });

  return json(200, { ok: true });
};

export const config: Config = {
  path: "/api/submit-vote",
  method: "POST",
};
