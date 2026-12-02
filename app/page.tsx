import { Footer } from "@/components/Footer";
import { Mascot } from "@/components/Mascot";
import { PhoneMock } from "@/components/PhoneMock";
import { StoreButtons } from "@/components/StoreButtons";
import { audienceLabel, decks, formatPrice, inkOn } from "@/lib/decks";

const steps = [
  { title: "Escolha o baralho", text: "Do leve ao que pega fogo. Tem baralho pra galera e baralho pra casal.", color: "#3B7BFF", face: "feliz", arms: "aceno" },
  { title: "Coloque quem vai jogar", text: "De 2 a 10 pessoas. O app passa a vez e conta os pontos sozinho.", color: "#FF6FAE", face: "pisca", arms: "baixo" },
  { title: "Vire a carta", text: "Cumpriu, ganha ponto. Passou, bebe as doses da carta. Sem bebida? Só a pontuação vale.", color: "#7B4DFF", face: "uau", arms: "cima" },
] as const;

const features = [
  { title: "Baralho do seu grupo", text: "Escreva as cartas com as piadas internas da turma. O primeiro é grátis, com até 25 cartas.", color: "#9BEA3B" },
  { title: "Misture os baralhos", text: "Junte todos os seus baralhos numa partida só. Cada carta aparece na cor do baralho dela.", color: "#FF7A1A" },
  { title: "Sem assinatura", text: "Os três primeiros baralhos são grátis. Os outros você compra um por vez, mais barato que um drink.", color: "#FFD60A" },
];

export default function Home() {
  const free = decks.filter((d) => d.isFree).length;
  return (
    <>
      <main>
        <section className="hero">
          <div className="wrap">
            <nav className="nav">
              <span className="logo">Vira!</span>
              <a className="pill-dark" href="#baixar">
                Baixar grátis
              </a>
            </nav>
            <div className="hero__grid">
              <div className="hero__copy">
                <div className="hero__mascots">
                  <Mascot color="#FF6FAE" face="pisca" width={86} rotate={-10} />
                  <Mascot color="#FFFFFF" face="feliz" arms="cima" width={104} className="lift" />
                  <Mascot color="#7B4DFF" face="topa" arms="aceno" width={86} rotate={10} />
                </div>
                <h1>Vira a carta, vira a noite.</h1>
                <p className="lead">Desafios, verdades e votações pra jogar na roda, com os amigos, no date ou a dois. Um celular, todo mundo junto.</p>
                <StoreButtons />
                <p className="note">Grátis pra começar. Só pra maiores de 18.</p>
              </div>
              <PhoneMock />
            </div>
          </div>
        </section>

        <section className="section section--lima">
          <div className="wrap">
            <h2>Como joga</h2>
            <ol className="steps">
              {steps.map((s, i) => (
                <li key={s.title} className="step">
                  <div className="step__head">
                    <span className="step__n" style={{ color: s.color }}>
                      {i + 1}
                    </span>
                    <Mascot color={s.color} face={s.face} arms={s.arms} width={72} rotate={8} />
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section section--white" id="baralhos">
          <div className="wrap">
            <h2>Um baralho pra cada noite</h2>
            <p className="section__lead">
              {decks.length} baralhos, pra galera e pra casal. {free} são grátis; os outros você libera um por vez, quando quiser, e são seus pra sempre.
            </p>
            <ul className="decks">
              {decks.map((d) => {
                const ink = inkOn(d.color);
                return (
                  <li key={d.id} className="deck" style={{ background: d.color, color: ink }}>
                    <div>
                      <h3>{d.name}</h3>
                      <p>{d.description}</p>
                    </div>
                    <div className="deck__foot">
                      <span>{audienceLabel(d.audience)}</span>
                      <span className={d.isFree ? "tag tag--free" : "tag"}>{d.isFree ? "Grátis" : formatPrice(d.priceCents)}</span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section className="section section--dark">
          <div className="wrap features">
            {features.map((f) => (
              <div key={f.title} className="feature" style={{ borderTopColor: f.color }}>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section section--rosa" id="baixar">
          <div className="wrap cta">
            <div className="cta__copy">
              <h2 className="cta__title">Bora jogar?</h2>
              <p className="lead">Baixe o Vira!, chame a galera e vire a primeira carta. Os baralhos grátis já vêm no app e funcionam sem internet.</p>
              <StoreButtons />
            </div>
            <div className="cta__mascots">
              <Mascot color="#FFD60A" face="uau" arms="cima" width={150} rotate={-8} />
              <Mascot color="#3B7BFF" face="feliz" arms="aceno" width={150} rotate={8} className="overlap" />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
