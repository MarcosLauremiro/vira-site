import data from "@/data/decks.json";

export type Deck = {
  id: string;
  name: string;
  description: string;
  color: string;
  audience: "todos" | "amigos" | "casal" | "quebra-gelo" | "encontro";
  isFree: boolean;
  priceCents: number | null;
};

export const decks = data as Deck[];

export function playersFit(a: Deck["audience"]): "casal" | "galera" | "ambos" {
  if (a === "casal") return "casal";
  if (a === "quebra-gelo" || a === "todos") return "ambos";
  return "galera";
}

export function audienceLabel(a: Deck["audience"]) {
  if (a === "casal") return "Pra casal";
  if (a === "quebra-gelo" || a === "todos") return "Casal ou galera";
  return "Pra galera";
}

export const formatPrice = (cents: number | null) =>
  cents == null ? "" : (cents / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

/** Texto escuro ou claro conforme a cor do fundo (mesma regra do app) */
const LIGHT = ["#9BEA3B", "#FFD60A", "#FF6FAE", "#FF7A1A", "#FFFFFF", "#2BD9C5"];
export const inkOn = (hex: string) => (LIGHT.includes(hex.toUpperCase()) ? "#111111" : "#FFFFFF");
