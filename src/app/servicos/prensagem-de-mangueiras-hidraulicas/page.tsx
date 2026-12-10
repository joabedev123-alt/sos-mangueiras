import type { Metadata } from "next";
import { ServiceDetail } from "@/components/ServiceDetail";

export const metadata: Metadata = {
  title: "Prensagem de mangueiras hidráulicas",
  description:
    "Prensagem e montagem de mangueiras hidráulicas. Informe o equipamento e envie referências da mangueira, extremidades e medidas.",
  alternates: {
    canonical: "/servicos/prensagem-de-mangueiras-hidraulicas",
  },
};

export default function PrensagemPage() {
  return (
    <ServiceDetail
      slug="prensagem-de-mangueiras-hidraulicas"
      title="Prensagem de mangueiras hidráulicas"
      summary="Serviço de prensagem e montagem sob consulta para máquinas, caminhões e equipamentos."
      bullets={[
        "Montagem alinhada à aplicação e à pressão da linha",
        "Atendimento de reposição e manutenção",
        "Orientação a partir de amostra, medida ou referência",
        "Uso comum em cilindros, bombas, comandos e retorno hidráulico",
      ]}
      requestTips={[
        "Equipamento ou veículo",
        "Referências da mangueira e das extremidades",
        "Medidas, bitola ou código do catálogo",
        "Fotos do ponto de instalação",
      ]}
      imageSrc="/media/servico-prensagem-mangueiras.jpg"
      imageAlt="Prensa de mangueiras hidráulicas e mangueiras prensadas com terminais metálicos"
    />
  );
}
