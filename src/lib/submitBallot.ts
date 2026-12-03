import { CATEGORIES } from "../data/categories";
import { isVotingOpen } from "../data/config";
import {
  appendBallotLog,
  buildCsvRow,
  downloadCsvRow,
  type ShoutoutDraft,
} from "./ballotStorage";

/** Ballots are emailed here via FormSubmit (no Netlify/Vercel backend). */
export const BALLOT_INBOX = "jake.burrows@meltwater.com";

const FORMSUBMIT_URL = `https://formsubmit.co/ajax/${BALLOT_INBOX}`;
const SUBMIT_TIMEOUT_MS = 12_000;

export type BallotPayload = {
  voterId: string;
  votes: Record<string, string>;
  shoutouts: { personId: string; note: string }[];
  lang: string;
};

export type SubmitResult = {
  csvRow: string;
  emailQueued: boolean;
  emailNote?: string;
};

export async function submitBallot(payload: BallotPayload): Promise<SubmitResult> {
  if (!isVotingOpen()) {
    throw new Error("Voting is closed");
  }

  for (const cat of CATEGORIES) {
    const nominee = payload.votes[cat.id];
    if (!nominee) throw new Error(`Missing vote for ${cat.id}`);
    if (nominee === payload.voterId) throw new Error("Self-vote not allowed");
  }

  const submittedAt = new Date().toISOString();
  const shoutouts: ShoutoutDraft[] = payload.shoutouts.slice(0, 3);
  const csvHeader = [
    "submittedAt",
    "voterId",
    "lang",
    ...CATEGORIES.map((c) => c.id),
    "shoutouts",
  ].join(",");
  const csvRow = buildCsvRow({
    submittedAt,
    voterId: payload.voterId,
    lang: payload.lang,
    votes: payload.votes,
    shoutouts,
  });

  // Always keep a local copy so results are not lost if email fails.
  appendBallotLog({
    submittedAt,
    voterId: payload.voterId,
    lang: payload.lang,
    votes: payload.votes,
    shoutouts,
    csvRow,
  });
  downloadCsvRow(csvRow, payload.voterId);

  const form = new FormData();
  form.set("_subject", `M|AWARDS 2026 ballot — ${payload.voterId}`);
  form.set("_template", "box");
  form.set("_captcha", "false");
  form.set("_honey", "");
  form.set("submittedAt", submittedAt);
  form.set("voterId", payload.voterId);
  form.set("lang", payload.lang);
  form.set("votes_json", JSON.stringify(payload.votes));
  form.set("shoutouts_json", JSON.stringify(shoutouts));
  form.set("csv_header", csvHeader);
  form.set("csv_row", csvRow);

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), SUBMIT_TIMEOUT_MS);

  try {
    const res = await fetch(FORMSUBMIT_URL, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: form,
      signal: controller.signal,
      referrerPolicy: "origin",
    });

    const text = await res.text();
    let emailQueued = false;
    let emailNote: string | undefined;

    try {
      const data = JSON.parse(text) as {
        success?: string | boolean;
        message?: string;
      };
      const ok =
        data.success === true ||
        data.success === "true" ||
        String(data.message ?? "")
          .toLowerCase()
          .includes("success");
      emailQueued = Boolean(ok) && res.ok;
      if (!emailQueued) {
        emailNote =
          data.message ||
          "FormSubmit did not confirm delivery. Your ballot CSV was still downloaded.";
      }
    } catch {
      // Cloudflare / HTML responses — treat email as uncertain.
      emailQueued = false;
      emailNote =
        "Email gateway was slow or blocked. Your ballot CSV was downloaded on this device.";
    }

    return { csvRow, emailQueued, emailNote };
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") {
      return {
        csvRow,
        emailQueued: false,
        emailNote:
          "Email timed out. Your ballot CSV was downloaded — paste the csv_row into /admin.html.",
      };
    }
    return {
      csvRow,
      emailQueued: false,
      emailNote:
        "Email failed. Your ballot CSV was downloaded — paste the csv_row into /admin.html.",
    };
  } finally {
    window.clearTimeout(timer);
  }
}
