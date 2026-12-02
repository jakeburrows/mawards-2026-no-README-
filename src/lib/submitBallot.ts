import { CATEGORIES } from "../data/categories";
import { isVotingOpen } from "../data/config";

/** Ballots are emailed here via FormSubmit (no Netlify/Vercel backend). */
export const BALLOT_INBOX = "jake.burrows@meltwater.com";

const FORMSUBMIT_URL = `https://formsubmit.co/ajax/${BALLOT_INBOX}`;

export type BallotPayload = {
  voterId: string;
  votes: Record<string, string>;
  shoutouts: { personId: string; note: string }[];
  lang: string;
};

export async function submitBallot(payload: BallotPayload): Promise<void> {
  if (!isVotingOpen()) {
    throw new Error("Voting is closed");
  }

  for (const cat of CATEGORIES) {
    const nominee = payload.votes[cat.id];
    if (!nominee) throw new Error(`Missing vote for ${cat.id}`);
    if (nominee === payload.voterId) throw new Error("Self-vote not allowed");
  }

  const submittedAt = new Date().toISOString();
  const shoutouts = payload.shoutouts.slice(0, 3);
  const csvHeader = [
    "submittedAt",
    "voterId",
    "lang",
    ...CATEGORIES.map((c) => c.id),
    "shoutouts",
  ].join(",");
  const csvRow = [
    submittedAt,
    payload.voterId,
    payload.lang,
    ...CATEGORIES.map((c) => payload.votes[c.id] ?? ""),
    shoutouts.map((s) => `${s.personId}:${s.note}`).join(" | "),
  ]
    .map((v) => {
      const s = String(v);
      return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    })
    .join(",");

  const res = await fetch(FORMSUBMIT_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      _subject: `M|AWARDS 2026 ballot — ${payload.voterId}`,
      _template: "box",
      _captcha: "false",
      submittedAt,
      voterId: payload.voterId,
      lang: payload.lang,
      votes_json: JSON.stringify(payload.votes),
      shoutouts_json: JSON.stringify(shoutouts),
      csv_header: csvHeader,
      csv_row: csvRow,
    }),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(text || `Ballot submit failed (${res.status})`);
  }
}
