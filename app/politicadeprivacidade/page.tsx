import type { Metadata } from "next";
import { PrivacyPolicy } from "@/components/PrivacyPolicy";

export const metadata: Metadata = {
  title: "Política de privacidade",
  description: "Quais dados o Vira! usa, por que, com quem compartilha e como pedir a exclusão.",
  alternates: { canonical: "/politicadeprivacidade/" },
};

export default function PoliticaDePrivacidade() {
  return <PrivacyPolicy />;
}
