# Site do Vira! (Next.js)

Página de apresentação do app Vira!, com a política de privacidade e os termos de uso
(o Google Play pede o link da política).

Os baralhos mostrados ficam em `data/decks.json`, uma cópia do catálogo do app.

## Rodar no computador

```
npm install
npm run dev      # abre em http://localhost:3000
```

## Atualizar os baralhos

Quando publicar ou mudar um baralho no app, rode (com a pasta do app ao lado, em `../gangji`):

```
npm run sync-decks
# ou: APP_DIR=/caminho/da/pasta/do/app npm run sync-decks
```

e faça commit do `data/decks.json`.

## Publicar (grátis na Vercel)

1. Em vercel.com, "Add New Project" e escolha o repositório `vira-site`.
2. Deploy (a Vercel reconhece o Next.js sozinha). A cada push, o site atualiza.

O site é estático (`npm run build` gera a pasta `out/`), então também sobe em
Netlify, Cloudflare Pages ou qualquer hospedagem simples.

## Onde mudar links e contato

Tudo em `lib/config.ts`: link do Google Play, App Store (quando tiver), Instagram,
e-mail de contato e o endereço final do site.

Links pra colocar no Google Play Console:
- Política de privacidade: `https://SEU-SITE/privacidade/`
