import { CATEGORIES } from "../data/categories";
import type { Lang } from "../i18n";

const DRAFT_KEY = "mawards-2026-ballot-draft";
const SUBMITTED_KEY = "mawards-2026-submitted-voters";
const DEVICE_VOTED_KEY = "mawards-2026-device-voted";
/** Anonymous vote rows only — no voter identity. */
const LOG_KEY = "mawards-2026-ballot-log";
/** Participation check-ins — voter identity only, no vote choices. */
const CHECKIN_KEY = "mawards-2026-checkins";
const COOKIE = "mawards2026_voted";
const DEVICE_COOKIE = "mawards2026_device";

export type ShoutoutDraft = { personId: string; note: string };

export type BallotDraft = {
  voterId: string;
  votes: Record<string, string>;
  shoutouts: ShoutoutDraft[];
  lang: Lang;
  savedAt: string;
};

/** Anonymous ballot — must not include voterId. */
export type BallotLogEntry = {
  submittedAt: string;
  ballotId: string;
  lang: string;
  votes: Record<string, string>;
  shoutouts: ShoutoutDraft[];
  csvRow: string;
};

export type CheckInEntry = {
  submittedAt: string;
  voterId: string;
  voterCode: string;
  csvRow: string;
};

function emptyVotes(): Record<string, string> {
  return Object.fromEntries(CATEGORIES.map((c) => [c.id, ""]));
}

export function loadDraft(): BallotDraft | null {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as BallotDraft;
    if (!parsed || typeof parsed !== "object") return null;
    return {
      voterId: typeof parsed.voterId === "string" ? parsed.voterId : "",
      votes: { ...emptyVotes(), ...(parsed.votes ?? {}) },
      shoutouts: Array.isArray(parsed.shoutouts)
        ? parsed.shoutouts
            .filter((s) => s && typeof s.personId === "string")
            .slice(0, 3)
            .map((s) => ({
              personId: s.personId,
              note: typeof s.note === "string" ? s.note : "",
            }))
        : [],
      lang: parsed.lang === "jp" ? "jp" : "en",
      savedAt: parsed.savedAt || new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function saveDraft(draft: Omit<BallotDraft, "savedAt">): BallotDraft {
  const next: BallotDraft = {
    ...draft,
    savedAt: new Date().toISOString(),
  };
  localStorage.setItem(DRAFT_KEY, JSON.stringify(next));
  return next;
}

export function clearDraft(): void {
  localStorage.removeItem(DRAFT_KEY);
}

export function hasSubmitted(voterId: string): boolean {
  if (!voterId) return false;
  return listSubmitted().includes(voterId);
}

/** True once this browser/device has cast at least one ballot. */
export function deviceHasVoted(): boolean {
  if (localStorage.getItem(DEVICE_VOTED_KEY) === "1") return true;
  if (cookieValue(DEVICE_COOKIE) === "1") return true;
  return listSubmitted().length > 0;
}

/** Lock this voter immediately so a second submit needs the revote password. */
export function markSubmitted(voterId: string): void {
  const set = new Set(listSubmitted());
  set.add(voterId);
  const list = [...set];
  localStorage.setItem(SUBMITTED_KEY, JSON.stringify(list));
  localStorage.setItem(DEVICE_VOTED_KEY, "1");
  const maxAge = 60 * 60 * 24 * 60;
  document.cookie = `${COOKIE}=${encodeURIComponent(list.join(","))};path=/;max-age=${maxAge};SameSite=Lax`;
  document.cookie = `${DEVICE_COOKIE}=1;path=/;max-age=${maxAge};SameSite=Lax`;
}

export function listSubmittedVoters(): string[] {
  return listSubmitted();
}

function listSubmitted(): string[] {
  const fromLs = readIdList(localStorage.getItem(SUBMITTED_KEY));
  const fromCookie = readIdList(cookieValue(COOKIE));
  const fromCheckins = loadCheckIns().map((c) => c.voterId);
  return [...new Set([...fromLs, ...fromCookie, ...fromCheckins])];
}

function readIdList(raw: string | null): string[] {
  if (!raw) return [];
  try {
    if (raw.startsWith("[")) {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed)
        ? parsed.filter((id): id is string => typeof id === "string")
        : [];
    }
    return raw
      .split(",")
      .map((s) => decodeURIComponent(s.trim()))
      .filter(Boolean);
  } catch {
    return raw
      .split(",")
      .map((s) => {
        try {
          return decodeURIComponent(s.trim());
        } catch {
          return s.trim();
        }
      })
      .filter(Boolean);
  }
}

function cookieValue(name: string): string | null {
  const match = document.cookie
    .split(";")
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${name}=`));
  return match ? match.slice(name.length + 1) : null;
}

function csvEscape(v: string): string {
  return /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;
}

/** Anonymous vote row — no voter identity. */
export function buildAnonCsvRow(input: {
  submittedAt: string;
  ballotId: string;
  lang: string;
  votes: Record<string, string>;
  shoutouts: ShoutoutDraft[];
}): string {
  const shoutouts = input.shoutouts
    .slice(0, 3)
    .map((s) => `${s.personId}:${s.note}`)
    .join(" | ");
  return [
    input.submittedAt,
    input.ballotId,
    input.lang,
    ...CATEGORIES.map((c) => input.votes[c.id] ?? ""),
    shoutouts,
  ]
    .map((v) => csvEscape(String(v)))
    .join(",");
}

/** Participation-only row — no vote choices. */
export function buildCheckInCsvRow(input: {
  submittedAt: string;
  voterId: string;
  voterCode: string;
}): string {
  return [input.submittedAt, input.voterId, input.voterCode, "checkin"]
    .map((v) => csvEscape(String(v)))
    .join(",");
}

export function appendBallotLog(entry: BallotLogEntry): void {
  const list = loadBallotLog();
  list.push(entry);
  localStorage.setItem(LOG_KEY, JSON.stringify(list));
}

export function loadBallotLog(): BallotLogEntry[] {
  try {
    const raw = localStorage.getItem(LOG_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as BallotLogEntry[]) : [];
  } catch {
    return [];
  }
}

export function appendCheckIn(entry: CheckInEntry): void {
  const list = loadCheckIns();
  if (list.some((c) => c.voterId === entry.voterId)) {
    // Keep latest timestamp for this voter
    const next = list.filter((c) => c.voterId !== entry.voterId);
    next.push(entry);
    localStorage.setItem(CHECKIN_KEY, JSON.stringify(next));
    return;
  }
  list.push(entry);
  localStorage.setItem(CHECKIN_KEY, JSON.stringify(list));
}

export function loadCheckIns(): CheckInEntry[] {
  try {
    const raw = localStorage.getItem(CHECKIN_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as CheckInEntry[]) : [];
  } catch {
    return [];
  }
}
