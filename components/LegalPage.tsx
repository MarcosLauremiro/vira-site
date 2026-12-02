import Link from "next/link";
import { Footer } from "./Footer";
import { Window } from "./Window";

export function LegalPage({ title, file, updated, children }: { title: string; file: string; updated: string; children: React.ReactNode }) {
  return (
    <>
      <main className="legal grid-bg">
        <div className="wrap">
          <nav className="nav">
            <Link href="/" className="logo">
              Vira!
            </Link>
            <Link className="btn btn--dark btn--sm" href="/#baixar">
              Baixar grátis
            </Link>
          </nav>
          <header className="legal__head">
            <h1>{title}</h1>
            <p>Atualizado em {updated}</p>
          </header>
          <Window title={file} bar="#111111" barInk="#FFFFFF" className="legal-win">
            <article className="legal__body">{children}</article>
          </Window>
        </div>
      </main>
      <Footer />
    </>
  );
}
