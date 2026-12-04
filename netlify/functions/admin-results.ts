import { getStore } from "@netlify/blobs";
import type { Config, Context } from "@netlify/functions";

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

type VoteRecord = {
  submittedAt: string;
  voterId: string;
  votes: Record<string, string>;
  shoutouts?: { personId: string; note: string }[];
  lang?: string;
};

function csvEscape(value: string): string {
  if (/[",\n\r]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

export default async (req: Request, _context: Context) => {
  if (req.method !== "GET") {
    return new Response("Method not allowed", { status: 405 });
  }

  const url = new URL(req.url);
  const token =
    url.searchParams.get("token") ??
    req.headers.get("x-admin-token") ??
    "";
  const expected = Netlify.env.get("ADMIN_TOKEN");
  if (!expected || token !== expected) {
    return new Response("Unauthorized", { status: 401 });
  }

  const store = getStore({ name: "mawards-votes", consistency: "strong" });
  const { blobs } = await store.list({ prefix: "vote-" });

  const rows: VoteRecord[] = [];
  for (const blob of blobs) {
    const data = await store.get(blob.key, { type: "json" });
    if (data && typeof data === "object") {
      rows.push(data as VoteRecord);
    }
  }

  rows.sort((a, b) => a.submittedAt.localeCompare(b.submittedAt));

  const header = [
    "submittedAt",
    "voterId",
    "lang",
    ...CATEGORY_IDS,
    "shoutouts",
  ];

  const lines = [header.join(",")];
  for (const row of rows) {
    const shout = (row.shoutouts ?? [])
      .map((s) => `${s.personId}:${s.note}`)
      .join(" | ");
    lines.push(
      [
        row.submittedAt,
        row.voterId,
        row.lang ?? "",
        ...CATEGORY_IDS.map((id) => row.votes?.[id] ?? ""),
        shout,
      ]
        .map((v) => csvEscape(String(v)))
        .join(","),
    );
  }

  // Tallies by category (ties keep all co-leaders)
  const tallies: Record<string, Record<string, number>> = {};
  for (const id of CATEGORY_IDS) tallies[id] = {};
  for (const row of rows) {
    for (const id of CATEGORY_IDS) {
      const nominee = row.votes?.[id];
      if (!nominee) continue;
      tallies[id][nominee] = (tallies[id][nominee] ?? 0) + 1;
    }
  }

  const summary = Object.fromEntries(
    CATEGORY_IDS.map((id) => {
      const counts = tallies[id];
      const max = Math.max(0, ...Object.values(counts));
      const leaders =
        max === 0
          ? []
          : Object.entries(counts)
              .filter(([, n]) => n === max)
              .map(([personId, n]) => ({ personId, votes: n }));
      return [id, { leaders, counts }];
    }),
  );

  const format = url.searchParams.get("format");
  if (format === "json") {
    return Response.json({
      totalBallots: rows.length,
      summary,
      rows,
    });
  }

  return new Response(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="mawards-2026-votes.csv"',
      "X-Ballot-Count": String(rows.length),
      "X-Summary": JSON.stringify(summary),
    },
  });
};

export const config: Config = {
  path: "/api/admin-results",
  method: "GET",
};
