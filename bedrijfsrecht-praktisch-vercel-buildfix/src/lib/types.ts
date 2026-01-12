export type OptionKey = "A" | "B" | "C" | "D";

export type Chapter = {
  id: number;
  number: number;
  title: string;
};

export type Question = {
  id: number;
  chapterId: number;
  text: string;
  options: Record<OptionKey, string>;
  correct: OptionKey;
  explanation?: string | null;
};

export type SeedFile = {
  chapters: Chapter[];
  questions: Question[];
};

export type RoundAnswer = {
  questionId: number;
  chosen: OptionKey;
  correct: OptionKey;
  isCorrect: boolean;
};

export type RoundResult = {
  id: string;
  createdAtIso: string;
  selectedChapterIds: number[];
  totalQuestions: number;
  correctCount: number;
  grade: number;
  answers: RoundAnswer[];
};
