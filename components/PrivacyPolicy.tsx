import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/config";

export const PRIVACY_UPDATED = "4 de dezembro de 2026";

function Mail({ subject }: { subject?: string }) {
  const href = subject ? `mailto:${site.contactEmail}?subject=${encodeURIComponent(subject)}` : `mailto:${site.contactEmail}`;
  return <a href={href}>{site.contactEmail}</a>;
}

export function PrivacyPolicy() {
  return (
    <LegalPage title="Política de privacidade" file="politica-de-privacidade.txt" updated={PRIVACY_UPDATED}>
      <p>
        Esta é a política de privacidade do <strong>Vira!</strong>, jogo de cartas para celular (Android e iPhone), e do site do Vira!. Ela explica quais
        dados usamos, por que usamos, com quem compartilhamos, por quanto tempo guardamos e como você exerce seus direitos pela Lei Geral de Proteção de
        Dados (Lei nº 13.709/2018, a LGPD).
      </p>

      <h2>Quem é o responsável</h2>
      <p>
        O Vira! é desenvolvido por <strong>{site.owner}</strong>, pessoa física, que é o controlador dos dados tratados pelo app. Para qualquer assunto de
        privacidade, inclusive pedidos sobre seus dados, o canal de atendimento é o e-mail <Mail />. Esse e-mail também é o canal de comunicação com a
        Autoridade Nacional de Proteção de Dados (ANPD).
      </p>

      <h2>O resumo</h2>
      <ul>
        <li>Você não cria conta e não informa nome, e-mail, telefone ou documento para jogar.</li>
        <li>Os nomes dos jogadores que você digita ficam só no seu celular.</li>
        <li>O app não acessa localização, contatos, fotos, câmera nem microfone.</li>
        <li>Não temos anúncios, não vendemos dados e não usamos rastreadores de publicidade ou de análise.</li>
        <li>O pagamento é feito pela Google Play ou pela App Store. Nunca recebemos dados do seu cartão.</li>
      </ul>

      <h2>Dados que ficam só no seu celular</h2>
      <p>Estes dados são guardados no próprio aparelho e não são enviados para nós:</p>
      <ul>
        <li>nomes ou apelidos dos jogadores da partida;</li>
        <li>seus ajustes (som, música, modo com bebida) e a confirmação de que você tem 18 anos ou mais;</li>
        <li>as cartas dos baralhos, salvas para jogar sem internet;</li>
        <li>o código de acesso ao nosso servidor, guardado no armazenamento seguro do sistema.</li>
      </ul>
      <p>Eles são apagados quando você desinstala o app ou limpa os dados dele nas configurações do celular.</p>

      <h2>Dados que ficam no nosso servidor</h2>
      <ul>
        <li>
          <strong>Identificador anônimo.</strong> Na primeira vez que o app se conecta, o servidor cria um código aleatório. Ele não contém seu nome nem
          qualquer dado do aparelho. Serve para ligar suas compras e seus baralhos do grupo ao seu app.
        </li>
        <li>
          <strong>Datas de criação e de último acesso</strong> desse identificador, para manter o serviço funcionando e saber quantas pessoas usam o app.
        </li>
        <li>
          <strong>Baralhos do grupo:</strong> nome, cor e o texto das cartas que você escreve na aba Do grupo, para você não perder o que criou.
        </li>
        <li>
          <strong>Compras:</strong> qual baralho foi liberado, a loja onde a compra foi feita, o código da transação e a data.
        </li>
      </ul>
      <p>
        Escreva nas cartas do grupo só o que você quer que fique guardado. Evite colocar dados pessoais de outras pessoas ou informações sensíveis, como saúde
        ou vida sexual de alguém identificável.
      </p>

      <h2>Dados técnicos de conexão</h2>
      <p>
        Quando o app ou o site se conectam à internet, o servidor recebe o endereço IP do aparelho. Usamos o IP por alguns minutos, só na memória do
        servidor, para limitar acessos abusivos; ele não é gravado no nosso banco de dados. Os provedores de hospedagem podem manter registros técnicos de
        acesso (IP, data e hora, endereço acessado) por um período curto, para segurança e funcionamento da infraestrutura.
      </p>

      <h2>Para que usamos e com qual base legal</h2>
      <ul>
        <li>
          <strong>Funcionamento do app, baralhos do grupo e compras:</strong> para entregar o serviço que você pediu (execução de contrato, art. 7º, V, da
          LGPD).
        </li>
        <li>
          <strong>Segurança, prevenção de fraude e estatísticas de uso:</strong> legítimo interesse (art. 7º, IX), sempre com o mínimo de dados e sem
          identificar você.
        </li>
        <li>
          <strong>Registros de compras exigidos por lei:</strong> cumprimento de obrigação legal ou regulatória (art. 7º, II), quando aplicável.
        </li>
      </ul>
      <p>Não usamos seus dados para publicidade, perfil de consumo ou decisões automatizadas.</p>

      <h2>Com quem compartilhamos</h2>
      <p>Só com os serviços necessários para o app funcionar, cada um com a finalidade abaixo:</p>
      <ul>
        <li>
          <strong>Google Play e App Store:</strong> processam o pagamento e confirmam as compras. Seguem as próprias políticas de privacidade.
        </li>
        <li>
          <strong>RevenueCat:</strong> confirma as compras feitas na loja. Recebe o identificador anônimo, os dados da compra (produto, data, loja) e
          informações técnicas do aparelho necessárias para isso, como sistema e versão do app.
        </li>
        <li>
          <strong>Railway:</strong> hospeda o servidor e o banco de dados.
        </li>
        <li>
          <strong>Expo (EAS Update):</strong> entrega as atualizações do app. Recebe informações técnicas, como versão do app e sistema do aparelho.
        </li>
        <li>
          <strong>Vercel:</strong> hospeda este site.
        </li>
      </ul>
      <p>
        Também podemos fornecer dados se uma autoridade exigir por lei ou ordem judicial. Não vendemos, alugamos nem cedemos seus dados para ninguém.
      </p>

      <h2>Transferência para fora do Brasil</h2>
      <p>
        Alguns desses serviços guardam dados em servidores fora do Brasil, como nos Estados Unidos. A transferência é necessária para entregar o serviço que
        você pediu (art. 33, IX, combinado com o art. 7º, V, da LGPD), e escolhemos fornecedores que adotam medidas de segurança reconhecidas.
      </p>

      <h2>Por quanto tempo guardamos</h2>
      <ul>
        <li>Dados do celular: até você desinstalar o app ou limpar os dados dele.</li>
        <li>Identificador, baralhos do grupo e compras: enquanto você usar o app, ou até você pedir a exclusão.</li>
        <li>Registros técnicos dos provedores: pelo prazo curto definido por cada um, para segurança.</li>
      </ul>
      <p>
        Depois de um pedido de exclusão, apagamos os dados em até 15 dias. Podemos manter só o que a lei obrigar, pelo prazo exigido, e você será
        avisado disso na resposta.
      </p>

      <h2>Como protegemos</h2>
      <ul>
        <li>Toda comunicação entre o app, o site e o servidor é criptografada (HTTPS).</li>
        <li>O código de acesso fica no armazenamento seguro do celular.</li>
        <li>O acesso ao banco de dados é restrito ao responsável pelo app.</li>
        <li>Guardamos só o mínimo necessário: nada de nome, e-mail ou telefone.</li>
      </ul>
      <p>Se acontecer um incidente de segurança que possa trazer risco a você, avisaremos os afetados e a ANPD, como a lei determina.</p>

      <h2>Seus direitos</h2>
      <p>Pela LGPD (art. 18), você pode pedir a qualquer momento:</p>
      <ul>
        <li>confirmação de que tratamos dados seus e acesso a eles;</li>
        <li>correção de dados incompletos, errados ou desatualizados;</li>
        <li>anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desacordo com a lei;</li>
        <li>portabilidade dos dados para outro serviço;</li>
        <li>eliminação dos seus dados;</li>
        <li>informação sobre com quem compartilhamos seus dados;</li>
        <li>informação sobre a possibilidade de não consentir e o que acontece nesse caso, e revogação do consentimento, quando ele for a base do tratamento.</li>
      </ul>
      <p>
        Você também pode reclamar na <a href="https://www.gov.br/anpd" target="_blank" rel="noopener noreferrer">ANPD</a>, mas pedimos que fale com a gente
        primeiro para resolvermos mais rápido.
      </p>

      <h2>Como pedir a exclusão dos seus dados</h2>
      <p>
        Mande um e-mail para <Mail subject="Apagar meus dados" /> com o assunto <strong>“Apagar meus dados”</strong>, dizendo que usa o Vira! e em qual
        celular (Android ou iPhone). Se precisarmos de alguma informação para encontrar seus dados, vamos pedir na resposta. Respondemos em até 15 dias e
        apagamos o identificador, os baralhos do grupo e o registro das compras no nosso servidor.
      </p>
      <p>
        Desinstalar o app apaga na hora tudo o que fica no celular. Compras feitas na loja continuam registradas na sua conta da Google Play ou da App Store,
        conforme as regras delas, e você pode recuperá-las em “Restaurar compras”.
      </p>

      <h2>Idade mínima</h2>
      <p>
        O Vira! é só para maiores de 18 anos, porque tem desafios com bebida alcoólica e conteúdo adulto. O app pede essa confirmação na primeira abertura.
        Não coletamos dados de menores de propósito. Se soubermos que coletamos, apagamos. Se você souber de um caso, avise em <Mail />.
      </p>

      <h2>Site</h2>
      <p>
        O site do Vira! não usa cookies, formulários nem ferramentas de análise ou publicidade. A hospedagem pode registrar dados técnicos de acesso, como
        descrito acima.
      </p>

      <h2>Mudanças nesta política</h2>
      <p>
        Se esta política mudar, a nova versão fica nesta página com a data de atualização no topo.
      </p>

      <h2>Contato</h2>
      <p>
        {site.owner} · <Mail />
      </p>
    </LegalPage>
  );
}
