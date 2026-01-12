"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import seed from "../../data/questions.json";
import type { Question, RoundResult } from "../../lib/types";
import { loadRounds } from "../../lib/storage";

export default function ResultPage() {
  const params = useSearchParams();
  const id = params.get("id");
  const rounds = useMemo(() => loadRounds(), []);
  const round = rounds.find(r => r.id === id) ?? rounds[0];

  const questions = seed.questions as Question[];
  const byId = useMemo(() => {
    const map = new Map<number, Question>();
    questions.forEach(q => map.set(q.id, q));
    return map;
  }, [questions]);

  if (!round) {
    return (
      <div className="container">
        <div className="header">
          <div>
            <div className="h1">Uitslag</div>
            <div className="muted small">Geen ronde gevonden.</div>
          </div>
          <Link className="btn" href="/">Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="header">
        <div>
          <div className="h1">Uitslag</div>
          <div className="muted small">{new Date(round.createdAtIso).toLocaleString()} – hoofdstukken {round.selectedChapterIds.join(", ")}</div>
        </div>
        <Link className="btn" href="/">Home</Link>
      </div>

      <div className="grid">
        <div className="card">
          <div className="row">
            <div className="pill">Score: <b>{round.correctCount}/{round.totalQuestions}</b></div>
            <div className="pill">Cijfer: <b>{round.grade.toFixed(1)}</b></div>
            <Link className="btn" href="/history">Resultaten</Link>
            <Link className="btn btnPrimary" href="/select">Nieuwe ronde</Link>
          </div>
        </div>

        <div className="card">
          <div className="grid">
            <div className="muted small">Detail per vraag</div>
            <hr className="hr" />
            {round.answers.map((a, idx) => {
              const q = byId.get(a.questionId);
              return (
                <div key={a.questionId}>
                  <div className="small muted">Vraag {idx + 1}</div>
                  <div style={{ margin: "6px 0" }}>{q?.text ?? "Onbekende vraag"}</div>
                  <div className="row small">
                    <span className={a.isCorrect ? "" : "muted"}>
                      Jouw antwoord: <b>{a.chosen}</b>
                    </span>
                    <span className="muted">Juiste antwoord: <b>{a.correct}</b></span>
                    <span style={{ color: a.isCorrect ? "var(--good)" : "var(--bad)" }}>
                      {a.isCorrect ? "Goed" : "Fout"}
                    </span>
                  </div>
                  {q?.explanation && <div className="muted small" style={{ marginTop: 6 }}>{q.explanation}</div>}
                  <hr className="hr" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
