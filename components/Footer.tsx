import Link from "next/link";
import { site } from "@/lib/config";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <p>Vira! é só pra maiores de 18 anos. Se beber, não dirija. Ninguém é obrigado a cumprir carta nenhuma.</p>
        <nav aria-label="Links do rodapé">
          <Link href="/teste/">Seja testador</Link>
          <Link href="/politicadeprivacidade/">Política de privacidade</Link>
          <Link href="/termos/">Termos de uso</Link>
          <a href={`mailto:${site.contactEmail}`}>Contato</a>
          {site.instagramUrl ? (
            <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          ) : null}
        </nav>
      </div>
    </footer>
  );
}
