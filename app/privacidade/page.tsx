import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/config";

export const metadata: Metadata = { title: "Política de privacidade" };

export default function Privacidade() {
  return (
    <LegalPage title="Política de privacidade" file="privacidade.txt" updated="2 de dezembro de 2026">
      <p>
        Esta política explica quais dados o app Vira! usa, por quê e como você pode pedir que sejam apagados. O responsável pelo app é{" "}
        {site.owner}, que você pode contatar em <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.
      </p>

      <h2>O resumo</h2>
      <ul>
        <li>Você não precisa criar conta, nem informar nome, e-mail ou telefone.</li>
        <li>Os nomes dos jogadores que você digita ficam só no seu celular.</li>
        <li>Não temos anúncios, não vendemos dados e não usamos rastreadores de publicidade.</li>
      </ul>

      <h2>Dados que ficam no seu celular</h2>
      <p>
        Nomes dos jogadores da partida, seus ajustes (som, música, bebida), a confirmação de idade e as cartas salvas pra jogar sem internet. Esses dados não
        saem do aparelho e somem quando você apaga o app.
      </p>

      <h2>Dados que ficam no nosso servidor</h2>
      <ul>
        <li>
          <strong>Um identificador anônimo:</strong> na primeira vez que o app se conecta, ele cria um código aleatório que não diz quem você é. Serve pra
          guardar seus baralhos do grupo e suas compras.
        </li>
        <li>
          <strong>Baralhos do grupo:</strong> os nomes, cores e cartas que você escreve na aba Do grupo, pra você não perder o que criou.
        </li>
        <li>
          <strong>Compras:</strong> quais baralhos foram liberados e quando.
        </li>
        <li>
          <strong>Último acesso:</strong> a data em que o app se conectou pela última vez, pra sabermos quantas pessoas usam o app.
        </li>
      </ul>

      <h2>Compras</h2>
      <p>
        As compras são feitas pela Google Play (Android) ou pela App Store (iPhone). Elas cuidam do pagamento: nós não recebemos o número do seu cartão nem
        seus dados bancários. Usamos o RevenueCat pra confirmar as compras; ele recebe o identificador anônimo e as informações da compra (produto, data e
        loja).
      </p>

      <h2>Com quem compartilhamos</h2>
      <p>
        Só com os serviços necessários pro app funcionar: a hospedagem do servidor e do banco de dados, a Google Play ou a App Store e o RevenueCat. Não
        vendemos nem alugamos seus dados.
      </p>

      <h2>Idade mínima</h2>
      <p>O Vira! é só pra maiores de 18 anos. O app pede essa confirmação na primeira abertura. Não coletamos dados de menores de idade de propósito.</p>

      <h2>Seus direitos e como apagar seus dados</h2>
      <p>
        Pela Lei Geral de Proteção de Dados (LGPD), você pode pedir acesso, correção ou exclusão dos seus dados. Pra apagar seus baralhos do grupo e o registro
        do seu identificador no servidor, escreva pra <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a> com o assunto “Apagar meus dados”.
        Respondemos em até 15 dias. Apagar o app remove na hora tudo o que fica no celular.
      </p>
      <p>
        Compras feitas na loja ficam registradas na sua conta da Google Play ou da App Store, de acordo com as regras delas.
      </p>

      <h2>Mudanças nesta política</h2>
      <p>Se esta política mudar, a nova versão fica nesta página com a data de atualização no topo.</p>
    </LegalPage>
  );
}
