"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import seed from "../../data/questions.json";
import type { OptionKey, Question, RoundAnswer } from "../../lib/types";
import { optionKeys, pickRandomQuestions, makeRoundResult } from "../../lib/quiz";
import { saveRound } from "../../lib/storage";
import { useRouter, useSearchParams } from "next/navigation";

const COUNT = 15;

type QuizState = {
  selectedChapterIds: number[];
  questions: Question[];
  index: number;
  answers: RoundAnswer[];
};

const SESSION_KEY = "brp_quiz_session_v1";

export default function QuizPage() {
  const params = useSearchParams();
  const router = useRouter();

  const chapterIds = useMemo(() => {
    const raw = params.get("chapters") ?? "";
    const ids = raw.split(",").map(s => parseInt(s.trim(), 10)).filter(n => Number.isFinite(n));
    return Array.from(new Set(ids));
  }, [params]);

  const allQuestions = seed.questions as Question[];

  const [state, setState] = useState<QuizState | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Load or create session
  useEffect(() => {
    if (chapterIds.length === 0) {
      setError("Geen hoofdstukken gekozen.");
      return;
    }

    const raw = window.localStorage.getItem(SESSION_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as QuizState;
        if (parsed?.questions?.length === COUNT) {
          setState(parsed);
          return;
        }
      } catch {}
    }

    const picked = pickRandomQuestions(allQuestions, chapterIds, COUNT);
    if (picked.length < COUNT) {
      setError(`Te weinig vragen. Beschikbaar: ${picked.length}. Voeg vragen toe aan questions.json.`);
      return;
    }

    const fresh: QuizState = { selectedChapterIds: chapterIds, questions: picked, index: 0, answers: [] };
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(fresh));
    setState(fresh);
  }, [chapterIds, allQuestions]);

  function persist(next: QuizState) {
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(next));
    setState(next);
  }

  function choose(option: OptionKey) {
    if (!state) return;
    const q = state.questions[state.index];
    const correct = q.correct;
    const isCorrect = option === correct;

    const nextAnswers: RoundAnswer[] = [
      ...state.answers,
      { questionId: q.id, chosen: option, correct, isCorrect },
    ];

    const isLast = state.index >= COUNT - 1;

    if (isLast) {
      const round = makeRoundResult({ selectedChapterIds: state.selectedChapterIds, answers: nextAnswers });
      saveRound(round);
      window.localStorage.removeItem(SESSION_KEY);
      router.push(`/result?id=${encodeURIComponent(round.id)}`);
      return;
    }

    const next: QuizState = { ...state, index: state.index + 1, answers: nextAnswers };
    persist(next);
  }

  if (error) {
    return (
      <div className="container">
        <div className="header">
          <div>
            <div className="h1">Quiz</div>
            <div className="muted small">{error}</div>
          </div>
          <Link className="btn" href="/select">Terug</Link>
        </div>
      </div>
    );
  }

  if (!state) {
    return (
      <div className="container">
        <div className="header">
          <div>
            <div className="h1">Quiz</div>
            <div className="muted small">Laden…</div>
          </div>
        </div>
      </div>
    );
  }

  const q = state.questions[state.index];

  return (
    <div className="container">
      <div className="header">
        <div>
          <div className="h1">Vraag {state.index + 1} / {COUNT}</div>
          <div className="muted small">Hoofdstukken: {state.selectedChapterIds.join(", ")}</div>
        </div>
        <Link className="btn" href="/select">Stop</Link>
      </div>

      <div className="card">
        <div className="grid">
          <div>{q.text}</div>
          <div className="grid">
            {optionKeys().map((k) => (
              <button key={k} className="option" onClick={() => choose(k)}>
                <span className="muted small">{k}</span><br />
                {q.options[k]}
              </button>
            ))}
          </div>
          <div className="muted small">Tip: we slaan pas op aan het einde van de ronde.</div>
        </div>
      </div>
    </div>
  );
}
