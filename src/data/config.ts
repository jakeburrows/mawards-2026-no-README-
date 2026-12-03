/** Shared vote gate (honor system). Overridable via Netlify env VOTE_PASSWORD. */
export const DEFAULT_VOTE_PASSWORD = "MoroEnereResp";

/** Allows a second ballot from the same person (admin / correction). */
export const REVOTE_PASSWORD = "MoroEnereResp1";

/** Voting closes end of day Dec 11, 2026 (JST). */
export const VOTING_CLOSES_AT = new Date("2026-12-11T23:59:59+09:00");

export const ADMIN_PATH = "/admin";

export function isVotingOpen(now = new Date()): boolean {
  return now.getTime() <= VOTING_CLOSES_AT.getTime();
}
