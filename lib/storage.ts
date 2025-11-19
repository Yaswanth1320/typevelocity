/**
 * localStorage utilities for saving and retrieving best scores
 */

export interface BestScore {
  wpm: number;
  accuracy: number;
  date: string;
}

const STORAGE_KEY = "typing-test-best-score";

export function saveBestScore(score: BestScore): void {
  if (typeof window === "undefined") return;

  const existing = getBestScore();
  if (!existing || score.wpm > existing.wpm) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(score));
  }
}

export function getBestScore(): BestScore | null {
  if (typeof window === "undefined") return null;

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;
    return JSON.parse(stored) as BestScore;
  } catch {
    return null;
  }
}

export function clearBestScore(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}

