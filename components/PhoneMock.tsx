/** Celular mostrando uma carta do jogo, como na tela do app. */
export function PhoneMock() {
  return (
    <div className="phone" aria-hidden="true">
      <div className="phone__screen">
        <div className="phone__top">
          <span>Encerrar</span>
          <span>3 de 20</span>
        </div>
        <div className="phone__bar">
          <span />
        </div>
        <p className="phone__turn">Vez de Bia</p>
        <div className="phone__card">
          <span className="phone__pts">
            2<small> pts</small>
          </span>
          <div>
            <p className="phone__title">Diva pop</p>
            <p className="phone__text">Faça uma performance de Poker Face</p>
          </div>
          <span className="phone__doses">2 doses</span>
        </div>
        <div className="phone__buttons">
          <span>Passou</span>
          <span className="dark">Cumpriu +2</span>
        </div>
      </div>
    </div>
  );
}
