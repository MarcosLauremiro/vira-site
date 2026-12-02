import { decks } from "@/lib/decks";

/** Faixa preta com os nomes dos baralhos passando (para quando o celular pede menos movimento). */
export function Ticker() {
  const names = decks.map((d) => d.name);
  const row = (
    <span className="ticker__row">
      {names.map((n, i) => (
        <span key={i} className="ticker__item">
          {n}
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24">
            <path d="M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z" fill="#FFD60A" />
          </svg>
        </span>
      ))}
    </span>
  );
  return (
    <div className="ticker" aria-label={`Baralhos: ${names.join(", ")}`}>
      <div className="ticker__track" aria-hidden="true">
        {row}
        {row}
      </div>
    </div>
  );
}
