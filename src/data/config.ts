/** Shared vote gate (honor system). Overridable via Netlify env VOTE_PASSWORD. */
export const DEFAULT_VOTE_PASSWORD = "MoroEnereResp";

/** Voting closes end of day Dec 11, 2026 (JST). */
export const VOTING_CLOSES_AT = new Date("2026-12-11T23:59:59+09:00");

export const ADMIN_PATH = "/admin";

export function isVotingOpen(now = new Date()): boolean {
  return now.getTime() <= VOTING_CLOSES_AT.getTime();
}
