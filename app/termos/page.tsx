import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/config";

export const metadata: Metadata = { title: "Termos de uso" };

export default function Termos() {
  return (
    <LegalPage title="Termos de uso" file="termos.txt" updated="2 de dezembro de 2026">
      <p>Ao usar o app Vira!, você concorda com estes termos. Eles são curtos de propósito.</p>

      <h2>Quem pode jogar</h2>
      <p>O Vira! é só pra maiores de 18 anos. Ao confirmar sua idade no app, você declara que tem 18 anos ou mais.</p>

      <h2>As cartas são sugestões</h2>
      <ul>
        <li>Ninguém é obrigado a cumprir carta nenhuma. Qualquer pessoa pode passar a vez, sem explicar.</li>
        <li>Cartas com contato físico só valem com quem topar. Respeite o “não” de todo mundo.</li>
        <li>O modo com bebida é opcional. Beba com moderação, respeite seus limites e, se beber, não dirija.</li>
        <li>Desafios de força e equilíbrio só devem ser feitos por quem está bem e tem espaço seguro.</li>
        <li>Você é responsável pelo que faz durante o jogo.</li>
      </ul>

      <h2>Compras</h2>
      <p>
        Os baralhos pagos e o baralho extra do grupo são compras únicas, sem assinatura, feitas pela Google Play ou pela App Store. Pedidos de reembolso
        seguem as regras da loja onde a compra foi feita. Um baralho comprado continua seu enquanto o app existir, em qualquer celular com a mesma conta da loja.
      </p>

      <h2>Baralhos do grupo</h2>
      <p>
        As cartas que você escreve são suas e você é responsável por elas. Não use o app pra escrever conteúdo ilegal, que incentive violência ou que exponha
        alguém sem consentimento. Podemos remover conteúdo que desrespeite estes termos.
      </p>

      <h2>O app</h2>
      <p>
        Fazemos o possível pra o app funcionar bem, mas ele é oferecido como está e pode mudar com o tempo: cartas, baralhos e funções podem ser adicionados,
        ajustados ou removidos.
      </p>

      <h2>Contato e lei aplicável</h2>
      <p>
        Dúvidas: <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>. Estes termos seguem a lei brasileira.
      </p>
    </LegalPage>
  );
}
