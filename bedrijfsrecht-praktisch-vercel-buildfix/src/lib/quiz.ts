import { OptionKey, Question, RoundAnswer, RoundResult } from "./types";

export function pickRandomQuestions(all: Question[], chapterIds: number[], count: number): Question[] {
  const pool = all.filter(q => chapterIds.includes(q.chapterId));
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

export function calcGrade(correctCount: number, total: number): number {
  const raw = (correctCount / total) * 10;
  // 1 decimaal
  return Math.round(raw * 10) / 10;
}

export function makeRoundResult(params: {
  selectedChapterIds: number[];
  answers: RoundAnswer[];
}): RoundResult {
  const totalQuestions = params.answers.length;
  const correctCount = params.answers.filter(a => a.isCorrect).length;
  const grade = calcGrade(correctCount, totalQuestions);
  return {
    id: cryptoRandomId(),
    createdAtIso: new Date().toISOString(),
    selectedChapterIds: params.selectedChapterIds,
    totalQuestions,
    correctCount,
    grade,
    answers: params.answers,
  };
}

function cryptoRandomId(): string {
  // Works in modern browsers; fallback is fine for dev.
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return "rnd_" + Math.random().toString(16).slice(2) + "_" + Date.now().toString(16);
}

export function optionKeys(): OptionKey[] {
  return ["A", "B", "C", "D"];
}
