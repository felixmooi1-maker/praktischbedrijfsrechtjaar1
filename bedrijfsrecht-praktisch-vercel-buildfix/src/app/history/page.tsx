"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { clearRounds, loadRounds } from "../../lib/storage";

export default function HistoryPage() {
  const [version, setVersion] = useState(0);
  const rounds = useMemo(() => loadRounds(), [version]);

  function wipe() {
    clearRounds();
    setVersion(v => v + 1);
  }

  return (
    <div className="container">
      <div className="header">
        <div>
          <div className="h1">Resultaten</div>
          <div className="muted small">Rondes staan lokaal opgeslagen in je browser.</div>
        </div>
        <div className="row">
          <Link className="btn" href="/">Home</Link>
          <Link className="btn btnPrimary" href="/select">Nieuwe ronde</Link>
        </div>
      </div>

      <div className="card">
        <div className="row" style={{ justifyContent: "space-between" }}>
          <div className="muted small">{rounds.length} rondes</div>
          <button className="btn" onClick={wipe} disabled={rounds.length === 0}>Wis alles</button>
        </div>

        <hr className="hr" />

        {rounds.length === 0 ? (
          <div className="muted small">Nog geen resultaten.</div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Datum/tijd</th>
                <th>Hoofdstukken</th>
                <th>Score</th>
                <th>Cijfer</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {rounds.map(r => (
                <tr key={r.id}>
                  <td>{new Date(r.createdAtIso).toLocaleString()}</td>
                  <td>{r.selectedChapterIds.join(", ")}</td>
                  <td>{r.correctCount}/{r.totalQuestions}</td>
                  <td>{r.grade.toFixed(1)}</td>
                  <td><Link className="btn" href={`/result?id=${encodeURIComponent(r.id)}`}>Open</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
