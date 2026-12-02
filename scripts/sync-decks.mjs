// Atualiza data/decks.json com o catálogo do app (só o que o site mostra).
//   npm run sync-decks                      -> procura o app em ../gangji
//   APP_DIR=/caminho/do/app npm run sync-decks
// Depois é só commitar o data/decks.json: o build usa esse arquivo.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const appDir = resolve(process.env.APP_DIR ?? join(here, "../../gangji"));
const src = join(appDir, "server/content/decks.json");
const out = join(here, "../data/decks.json");

if (!existsSync(src)) {
  console.error(`Não achei o catálogo em ${src}. Use APP_DIR=/caminho/da/pasta/do/app npm run sync-decks`);
  process.exit(1);
}

const decks = JSON.parse(readFileSync(src, "utf8"))
  .filter((d) => d.status === "publicado")
  .sort((a, b) => a.sortOrder - b.sortOrder)
  .map(({ id, name, description, color, audience, isFree, priceCents }) => ({ id, name, description, color, audience, isFree, priceCents }));

writeFileSync(out, JSON.stringify(decks, null, 2) + "\n");
console.log(`${decks.length} baralhos copiados de ${src}`);
