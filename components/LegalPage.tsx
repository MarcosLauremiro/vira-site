import Link from "next/link";
import { Footer } from "./Footer";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <>
      <main className="legal">
        <header className="legal__top">
          <div className="wrap">
            <nav className="nav">
              <Link href="/" className="logo" style={{ textDecoration: "none" }}>
                Vira!
              </Link>
              <Link className="pill-dark" href="/#baixar">
                Baixar grátis
              </Link>
            </nav>
            <h1>{title}</h1>
            <p>Atualizado em {updated}</p>
          </div>
        </header>
        <article className="legal__body">{children}</article>
      </main>
      <Footer />
    </>
  );
}
