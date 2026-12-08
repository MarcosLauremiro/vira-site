import { DeckGrid } from "@/components/DeckGrid";
import { Footer } from "@/components/Footer";
import { Mascot } from "@/components/Mascot";
import { PhoneMock } from "@/components/PhoneMock";
import { Starburst } from "@/components/Starburst";
import { StoreButtons } from "@/components/StoreButtons";
import { Ticker } from "@/components/Ticker";
import { Window } from "@/components/Window";
import { decks } from "@/lib/decks";

const steps = [
  { file: "passo_1.exe", title: "Escolha o baralho", text: "Do leve ao que pega fogo. Tem baralho pra galera e baralho pra casal.", color: "#3B7BFF", ink: "#FFFFFF", face: "feliz", arms: "aceno" },
  { file: "passo_2.exe", title: "Chame a roda", text: "De 2 a 10 pessoas num celular só. O app passa a vez e conta os pontos.", color: "#FF6FAE", ink: "#111111", face: "pisca", arms: "baixo" },
  { file: "passo_3.exe", title: "Vire a carta", text: "Cumpriu, ganha ponto. Passou, bebe as doses da carta. Sem bebida, vale só a pontuação.", color: "#7B4DFF", ink: "#FFFFFF", face: "uau", arms: "cima" },
] as const;

const features = [
  { file: "do_grupo.exe", title: "Baralho do seu grupo", text: "Escreva as cartas com as piadas internas da turma. O primeiro é grátis, com até 25 cartas.", color: "#9BEA3B" },
  { file: "misturar.exe", title: "Misture os baralhos", text: "Junte todos os seus baralhos numa partida só. Cada carta aparece na cor do baralho dela.", color: "#FF7A1A" },
  { file: "sem_assinatura.exe", title: "Sem assinatura", text: "Quatro baralhos grátis. Os outros você compra um por vez, mais barato que um drink.", color: "#FFD60A" },
];

export default function Home() {
  const free = decks.filter((d) => d.isFree).length;
  return (
    <>
      <main>
        <section className="hero grid-bg">
          <div className="wrap">
            <nav className="nav">
              <a href="#" className="logo" aria-label="Vira!, início">
                Vira!
              </a>
              <span className="nav__links">
                <a href="#como-joga">Como joga</a>
                <a href="#baralhos">Baralhos</a>
              </span>
              <a className="btn btn--dark btn--sm" href="/teste/">
                Testar grátis
              </a>
            </nav>

            <div className="hero__grid">
              <div className="hero__copy">
                <span className="kicker">O jogo de cartas da roda</span>
                <h1>
                  Vira a carta,
                  <span className="hero__bubble">vira a noite.</span>
                </h1>
                <p className="lead">Desafios, verdades e votações pra jogar com os amigos, no date ou a dois. Um celular, todo mundo junto.</p>
                <StoreButtons />
                <p className="note">
                  {decks.length} baralhos, {free} grátis. Só pra maiores de 18. <a href="/teste/">Como entrar no teste</a>
                </p>
              </div>

              <div className="hero__art">
                <Starburst color="#FF6FAE" size={520} className="hero__burst" />
                <span className="sticker sticker--age" aria-hidden="true">
                  18+
                </span>
                <span className="speech" aria-hidden="true">
                  Sua vez!
                </span>
                <PhoneMock />
                <Mascot color="#9BEA3B" face="topa" arms="aceno" width={120} rotate={8} className="hero__mascot" />
              </div>
            </div>
          </div>
        </section>

        <Ticker />

        <section className="section section--lima grid-bg" id="como-joga">
          <div className="wrap">
            <h2 className="title-chip">Como joga</h2>
            <ol className="steps">
              {steps.map((s, i) => (
                <li key={s.file}>
                  <Window title={s.file} bar={s.color} barInk={s.ink} className="step" bodyClassName="step__body">
                    <div className="step__head">
                      <span className="step__n" style={{ color: s.color }}>
                        {i + 1}
                      </span>
                      <Mascot color={s.color} face={s.face} arms={s.arms} width={72} rotate={8} />
                    </div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </Window>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section section--cream" id="baralhos">
          <div className="wrap">
            <Window title="baralhos.exe" bar="#111111" barInk="#FFFFFF" className="decks-win" bodyClassName="decks-win__body">
              <h2>Um baralho pra cada noite</h2>
              <p className="section__lead">
                Pra galera e pra casal. {free} são grátis; os outros você libera um por vez, quando quiser, e são seus pra sempre.
              </p>
              <DeckGrid />
            </Window>
          </div>
        </section>

        <section className="section section--dark">
          <div className="wrap features">
            {features.map((f) => (
              <Window key={f.file} title={f.file} bar={f.color} className="feature" bodyClassName="feature__body">
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </Window>
            ))}
          </div>
        </section>

        <section className="section section--rosa grid-bg" id="baixar">
          <Starburst color="#FFD60A" size={260} points={12} className="cta__burst" />
          <div className="wrap cta">
            <div className="cta__copy">
              <h2 className="cta__title">Bora jogar?</h2>
              <p className="lead">O Vira! está em teste no Google Play. Entre no grupo de testadores, chame a galera e vire a primeira carta.</p>
              <StoreButtons />
              <p className="note">
                <a href="/teste/">Veja o passo a passo do teste</a>
              </p>
            </div>
            <div className="cta__mascots">
              <span className="speech speech--left" aria-hidden="true">
                Topa?
              </span>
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
