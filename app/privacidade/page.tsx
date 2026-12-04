import type { Metadata } from "next";
import { PrivacyPolicy } from "@/components/PrivacyPolicy";

/** Endereço antigo: mostra a mesma política e aponta o endereço oficial pros buscadores. */
export const metadata: Metadata = {
  title: "Política de privacidade",
  alternates: { canonical: "/politicadeprivacidade/" },
};

export default function Privacidade() {
  return <PrivacyPolicy />;
}
