"use client";

import { useMemo } from "react";
import Link from "next/link";
import { loadRounds } from "../lib/storage";

export default function HomePage() {
  const rounds = useMemo(() => loadRounds(), []);

  return (
    <div className="container">
      <div className="header">
        <div>
          <div className="h1">Bedrijfsrecht Praktisch – Quiz</div>
          <div className="muted small">Hoofdstukken 3–7, 15 vragen per ronde, resultaten in localStorage.</div>
        </div>
      </div>

      <div className="grid">
        <div className="card">
          <div className="row">
            <Link className="btn btnPrimary" href="/select">Nieuwe ronde</Link>
            <Link className="btn" href="/history">Resultaten</Link>
          </div>
          <hr className="hr" />
          <div className="muted small">
            Laatste ronde: {rounds[0] ? `${new Date(rounds[0].createdAtIso).toLocaleString()} – ${rounds[0].grade}` : "geen"}
          </div>
        </div>
      </div>
    </div>
  );
}
