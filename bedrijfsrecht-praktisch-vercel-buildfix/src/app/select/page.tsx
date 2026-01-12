"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import seed from "../../data/questions.json";
import type { Chapter } from "../../lib/types";

const COUNT = 15;

export default function SelectPage() {
  const chapters = (seed.chapters as Chapter[]).filter(c => [3,4,5,6,7].includes(c.number));
  const [selected, setSelected] = useState<Record<number, boolean>>(() => {
    const init: Record<number, boolean> = {};
    chapters.forEach(c => { init[c.id] = true; });
    return init;
  });

  const selectedIds = useMemo(
    () => chapters.filter(c => selected[c.id]).map(c => c.id),
    [chapters, selected]
  );

  const allSelected = selectedIds.length === chapters.length;
  const anySelected = selectedIds.length > 0;

  function toggle(id: number) {
    setSelected(prev => ({ ...prev, [id]: !prev[id] }));
  }

  function selectAll() {
    const next: Record<number, boolean> = {};
    chapters.forEach(c => { next[c.id] = true; });
    setSelected(next);
  }

  function clearAll() {
    const next: Record<number, boolean> = {};
    chapters.forEach(c => { next[c.id] = false; });
    setSelected(next);
  }

  return (
    <div className="container">
      <div className="header">
        <div>
          <div className="h1">Kies hoofdstukken</div>
          <div className="muted small">Je kiest 1 of meer hoofdstukken. Daarna start je een ronde van {COUNT} vragen.</div>
        </div>
        <Link className="btn" href="/">Home</Link>
      </div>

      <div className="card">
        <div className="grid">
          {chapters.map(ch => (
            <label key={ch.id} className="pill" style={{ cursor: "pointer" }}>
              <input
                type="checkbox"
                checked={!!selected[ch.id]}
                onChange={() => toggle(ch.id)}
                style={{ transform: "scale(1.1)" }}
              />
              <span>Hoofdstuk {ch.number}</span>
              <span className="muted small">{ch.title}</span>
            </label>
          ))}

          <div className="row">
            <button className="btn" onClick={selectAll} disabled={allSelected}>Selecteer alles</button>
            <button className="btn" onClick={clearAll} disabled={!anySelected}>Alles uit</button>
          </div>

          <hr className="hr" />

          <StartButton selectedIds={selectedIds} />
          {!anySelected && <div className="muted small">Selecteer minimaal 1 hoofdstuk.</div>}
        </div>
      </div>
    </div>
  );
}

function StartButton({ selectedIds }: { selectedIds: number[] }) {
  const href = anyHref(selectedIds);
  return (
    <Link
      className={"btn btnPrimary"}
      href={href}
      aria-disabled={selectedIds.length === 0}
      onClick={(e) => {
        if (selectedIds.length === 0) e.preventDefault();
      }}
    >
      Start ronde (15 vragen)
    </Link>
  );
}

function anyHref(selectedIds: number[]) {
  if (selectedIds.length === 0) return "/select";
  const qs = new URLSearchParams();
  qs.set("chapters", selectedIds.join(","));
  return "/quiz?" + qs.toString();
}
