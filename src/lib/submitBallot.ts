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
/** Per-request timeout. FormSubmit is often slow; keep this generous. */
const SUBMIT_TIMEOUT_MS = 25_000;
/** Pause between the two emails so FormSubmit does not drop one of a pair. */
const BETWEEN_EMAILS_MS = 1_200;
const RETRY_DELAY_MS = 1_800;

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

function sleep(ms: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

async function postFormOnce(form: FormData): Promise<{
  emailQueued: boolean;
  emailNote?: string;
  retryable: boolean;
}> {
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
    try {
      const data = JSON.parse(text) as {
        success?: string | boolean;
        message?: string;
        ok?: boolean;
        error?: { code?: string; message?: string };
      };
      const ok =
        data.ok === true ||
        data.success === true ||
        data.success === "true" ||
        String(data.message ?? "")
          .toLowerCase()
          .includes("success");
      if (ok && res.ok) return { emailQueued: true, retryable: false };
      const note =
        data.error?.message ||
        data.message ||
        "FormSubmit did not confirm delivery. Votes are still locked on this device.";
      const retryable =
        res.status === 429 ||
        data.error?.code === "rate_limited" ||
        res.status >= 500;
      return { emailQueued: false, emailNote: note, retryable };
    } catch {
      return {
        emailQueued: false,
        emailNote:
          "Email gateway was slow or blocked. Your votes are still saved on this device.",
        retryable: true,
      };
    }
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") {
      return {
        emailQueued: false,
        emailNote:
          "Email timed out. Your votes are still locked on this device.",
        // May still arrive server-side — do not auto-retry timeouts.
        retryable: false,
      };
    }
    return {
      emailQueued: false,
      emailNote: "Email failed. Your votes are still locked on this device.",
      retryable: true,
    };
  } finally {
    window.clearTimeout(timer);
  }
}

/** One FormSubmit post with a single retry on rate-limit / transient errors. */
async function postForm(form: FormData): Promise<{
  emailQueued: boolean;
  emailNote?: string;
}> {
  const first = await postFormOnce(form);
  if (first.emailQueued || !first.retryable) {
    return { emailQueued: first.emailQueued, emailNote: first.emailNote };
  }
  await sleep(RETRY_DELAY_MS);
  const second = await postFormOnce(form);
  return { emailQueued: second.emailQueued, emailNote: second.emailNote || first.emailNote };
}

/**
 * Sends two separate FormSubmit messages so vote choices stay anonymous:
 * 1) ballot — votes + shoutouts with a random ballotId (no voter identity)
 * 2) check-in — voterId / voterCode only (for “who hasn’t voted”)
 *
 * Sent sequentially (not in parallel). Concurrent FormSubmit posts from the
 * same browser were dropping ~1 in 40 anonymous ballots.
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

  // Ballot first (tallies), then check-in — never fire both at once.
  const ballotResult = await postForm(ballotForm);
  await sleep(BETWEEN_EMAILS_MS);
  const checkInResult = await postForm(checkInForm);

  const emailQueued = checkInResult.emailQueued && ballotResult.emailQueued;
  let emailNote: string | undefined;
  if (!emailQueued) {
    if (!ballotResult.emailQueued && !checkInResult.emailQueued) {
      emailNote =
        ballotResult.emailNote ||
        checkInResult.emailNote ||
        "Email may be delayed. Your vote is still locked on this device.";
    } else if (!ballotResult.emailQueued) {
      emailNote =
        "Anonymous ballot email may be delayed — please revote if it does not appear in the inbox. Check-in was sent.";
    } else {
      emailNote =
        "Check-in email may be delayed. Your anonymous ballot was sent.";
    }
  }

  return { csvRow: anonCsv, emailQueued, emailNote };
}
