import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Mascot } from "@/components/Mascot";
import { Window } from "@/components/Window";
import { site } from "@/lib/config";

export const metadata: Metadata = {
  title: "Seja testador do Vira!",
  description: "Jogue o Vira! antes de todo mundo: entre no teste do Google Play em 3 passos. Só Android, só pra maiores de 18.",
  alternates: { canonical: "/teste/" },
};

const steps = [
  {
    file: "passo_1.exe",
    title: "Entre no grupo de testadores",
    text: "Abra o grupo e toque em Participar. Use a mesma conta Google do seu celular Android.",
    action: "Entrar no grupo",
    href: site.testGroupUrl,
    color: "#3B7BFF",
    ink: "#FFFFFF",
  },
  {
    file: "passo_2.exe",
    title: "Aceite o convite do teste",
    text: "Com a mesma conta, abra o link e toque em Tornar-se testador. Sem esse passo, o Google Play não libera o app.",
    action: "Aceitar o teste",
    href: site.testOptInUrl,
    color: "#FF6FAE",
    ink: "#111111",
  },
  {
    file: "passo_3.exe",
    title: "Instale e jogue",
    text: "Baixe o Vira! pela Play Store, chame a galera e vire a primeira carta.",
    action: "Abrir na Play Store",
    href: site.playStoreUrl,
    color: "#7B4DFF",
    ink: "#FFFFFF",
  },
];

export default function Teste() {
  return (
    <>
      <main className="legal grid-bg">
        <div className="wrap">
          <nav className="nav">
            <Link href="/" className="logo">
              Vira!
            </Link>
            <a className="btn btn--dark btn--sm" href={site.testGroupUrl} target="_blank" rel="noopener noreferrer">
              Entrar no grupo
            </a>
          </nav>

          <header className="teste__head">
            <div>
              <span className="kicker">Teste fechado no Google Play</span>
              <h1>Jogue o Vira! antes de todo mundo</h1>
              <p className="lead">Leva uns 2 minutos. O teste é grátis e você joga os baralhos que estiverem liberados no app.</p>
            </div>
            <Mascot color="#FFD60A" face="uau" arms="cima" width={150} rotate={8} className="teste__mascot" />
          </header>

          <ol className="teste__steps">
            {steps.map((s, i) => (
              <li key={s.file}>
                <Window title={s.file} bar={s.color} barInk={s.ink} className="teste__step">
                  <span className="teste__n">{i + 1}</span>
                  <h2>{s.title}</h2>
                  <p>{s.text}</p>
                  <a className="btn btn--dark" href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.action}
                  </a>
                </Window>
              </li>
            ))}
          </ol>

          <Window title="leia_antes.txt" bar="#111111" barInk="#FFFFFF" className="teste__info">
            <ul>
              <li>
                <strong>Só Android, pelo Google Play.</strong> No iPhone, o Vira! chega em breve na App Store.
              </li>
              <li>
                <strong>Use sempre a mesma conta Google</strong> no grupo, no convite e na Play Store. Com contas diferentes, o app não aparece.
              </li>
              <li>
                <strong>Fique com o app instalado por 14 dias.</strong> É o tempo que o Google pede pra liberar o Vira! pra todo mundo.
              </li>
              <li>
                <strong>Achou um erro ou tem uma ideia?</strong> Manda pra <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.
              </li>
              <li>
                <strong>Só pra maiores de 18.</strong> O Vira! tem desafios com bebida e conteúdo adulto.
              </li>
            </ul>
          </Window>
        </div>
      </main>
      <Footer />
    </>
  );
}
