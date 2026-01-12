import { RoundResult } from "./types";

const KEY = "brp_rounds_v1";

export function loadRounds(): RoundResult[] {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as RoundResult[];
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

export function saveRound(round: RoundResult): void {
  const rounds = loadRounds();
  const next = [round, ...rounds];
  window.localStorage.setItem(KEY, JSON.stringify(next));
}

export function clearRounds(): void {
  window.localStorage.removeItem(KEY);
}
