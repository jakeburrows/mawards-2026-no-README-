import { CATEGORIES } from "../data/categories";
import type { Lang } from "../i18n";

const DRAFT_KEY = "mawards-2026-ballot-draft";
const SUBMITTED_KEY = "mawards-2026-submitted-voters";

export type ShoutoutDraft = { personId: string; note: string };

export type BallotDraft = {
  voterId: string;
  votes: Record<string, string>;
  shoutouts: ShoutoutDraft[];
  lang: Lang;
  savedAt: string;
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
  return listSubmitted().includes(voterId);
}

export function markSubmitted(voterId: string): void {
  const set = new Set(listSubmitted());
  set.add(voterId);
  localStorage.setItem(SUBMITTED_KEY, JSON.stringify([...set]));
}

function listSubmitted(): string[] {
  try {
    const raw = localStorage.getItem(SUBMITTED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((id): id is string => typeof id === "string")
      : [];
  } catch {
    return [];
  }
}
