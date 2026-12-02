"use client";

import { useState } from "react";
import { audienceLabel, decks, formatPrice, inkOn, playersFit } from "@/lib/decks";

const FILTERS = [
  { id: "todos", label: "Todos" },
  { id: "galera", label: "Pra galera" },
  { id: "casal", label: "Pra casal" },
] as const;

/** Baralhos com filtro por público. */
export function DeckGrid() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("todos");
  const shown = decks.filter((d) => {
    if (filter === "todos") return true;
    const fit = playersFit(d.audience);
    return fit === filter || fit === "ambos";
  });

  return (
    <>
      <div className="tabs" role="group" aria-label="Filtrar baralhos">
        {FILTERS.map((f) => (
          <button key={f.id} type="button" className="tab" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
            {f.label}
          </button>
        ))}
        <span className="tabs__count" aria-live="polite">
          {shown.length} baralhos
        </span>
      </div>
      <ul className="decks">
        {shown.map((d, i) => {
          const ink = inkOn(d.color);
          return (
            <li key={d.id} className="deck" style={{ background: d.color, color: ink, rotate: `${[-1, 0.6, -0.4, 1][i % 4]}deg` }}>
              <div className="deck__head">
                <span className="deck__badge">V</span>
                <span className={d.isFree ? "tag tag--free" : "tag"}>{d.isFree ? "Grátis" : formatPrice(d.priceCents)}</span>
              </div>
              <h3>{d.name}</h3>
              <p>{d.description}</p>
              <span className="deck__who">{audienceLabel(d.audience)}</span>
            </li>
          );
        })}
      </ul>
    </>
  );
}
