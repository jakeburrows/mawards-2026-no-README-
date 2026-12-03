import { CATEGORIES } from "../data/categories";
import { isVotingOpen } from "../data/config";
import { voterCodeFor } from "../data/people";
import {
  appendBallotLog,
  appendCheckIn,
  buildAnonCsvRow,
  buildCheckInCsvRow,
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

async function postForm(form: FormData, signal: AbortSignal): Promise<{
  emailQueued: boolean;
  emailNote?: string;
}> {
  const res = await fetch(FORMSUBMIT_URL, {
    method: "POST",
    headers: { Accept: "application/json" },
    body: form,
    signal,
    referrerPolicy: "origin",
  });
  const text = await res.text();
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
    if (ok && res.ok) return { emailQueued: true };
    return {
      emailQueued: false,
      emailNote:
        data.message ||
        "FormSubmit did not confirm delivery. Votes are still locked on this device.",
    };
  } catch {
    return {
      emailQueued: false,
      emailNote:
        "Email gateway was slow or blocked. Your votes are still saved on this device.",
    };
  }
}

/**
 * Sends two separate FormSubmit messages so vote choices stay anonymous:
 * 1) check-in — voterId / voterCode only (for “who hasn’t voted”)
 * 2) ballot — votes + shoutouts with a random ballotId (no voter identity)
 */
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
  const ballotId = crypto.randomUUID();
  const voterCode = voterCodeFor(payload.voterId);

  const anonCsv = buildAnonCsvRow({
    submittedAt,
    ballotId,
    lang: payload.lang,
    votes: payload.votes,
    shoutouts,
  });
  const checkInCsv = buildCheckInCsvRow({
    submittedAt,
    voterId: payload.voterId,
    voterCode,
  });

  appendBallotLog({
    submittedAt,
    ballotId,
    lang: payload.lang,
    votes: payload.votes,
    shoutouts,
    csvRow: anonCsv,
  });
  appendCheckIn({
    submittedAt,
    voterId: payload.voterId,
    voterCode,
    csvRow: checkInCsv,
  });

  const checkInForm = new FormData();
  checkInForm.set("_subject", `M|AWARDS 2026 check-in — ${voterCode}`);
  checkInForm.set("_template", "box");
  checkInForm.set("_captcha", "false");
  checkInForm.set("_honey", "");
  checkInForm.set("type", "checkin");
  checkInForm.set("submittedAt", submittedAt);
  checkInForm.set("voterCode", voterCode);
  checkInForm.set("voterId", payload.voterId);
  checkInForm.set("csv_row", checkInCsv);

  const ballotForm = new FormData();
  ballotForm.set("_subject", `M|AWARDS 2026 anonymous ballot — ${ballotId.slice(0, 8)}`);
  ballotForm.set("_template", "box");
  ballotForm.set("_captcha", "false");
  ballotForm.set("_honey", "");
  ballotForm.set("type", "ballot");
  ballotForm.set("submittedAt", submittedAt);
  ballotForm.set("ballotId", ballotId);
  ballotForm.set("lang", payload.lang);
  ballotForm.set("votes_json", JSON.stringify(payload.votes));
  ballotForm.set(
    "shoutouts_json",
    JSON.stringify(shoutouts.map((s) => ({ personId: s.personId, note: s.note }))),
  );
  ballotForm.set(
    "csv_header",
    [
      "submittedAt",
      "ballotId",
      "lang",
      ...CATEGORIES.map((c) => c.id),
      "shoutouts",
    ].join(","),
  );
  ballotForm.set("csv_row", anonCsv);

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), SUBMIT_TIMEOUT_MS);

  try {
    // Fire both; participation + anonymous votes stay separated in email.
    const [checkInResult, ballotResult] = await Promise.all([
      postForm(checkInForm, controller.signal),
      postForm(ballotForm, controller.signal),
    ]);
    const emailQueued = checkInResult.emailQueued && ballotResult.emailQueued;
    const emailNote = emailQueued
      ? undefined
      : ballotResult.emailNote || checkInResult.emailNote;
    return { csvRow: anonCsv, emailQueued, emailNote };
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") {
      return {
        csvRow: anonCsv,
        emailQueued: false,
        emailNote:
          "Email timed out. Your votes are still locked on this device.",
      };
    }
    return {
      csvRow: anonCsv,
      emailQueued: false,
      emailNote: "Email failed. Your votes are still locked on this device.",
    };
  } finally {
    window.clearTimeout(timer);
  }
}
