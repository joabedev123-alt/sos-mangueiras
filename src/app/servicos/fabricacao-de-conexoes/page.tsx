import type { Metadata } from "next";
import { ServiceDetail } from "@/components/ServiceDetail";

export const metadata: Metadata = {
  title: "Fabricação de conexões",
  description:
    "Fabricação de conexões a partir de amostra, desenho, medidas ou referência, sujeita à avaliação da equipe.",
  alternates: { canonical: "/servicos/fabricacao-de-conexoes" },
};

export default function FabricacaoConexoesPage() {
  return (
    <ServiceDetail
      slug="fabricacao-de-conexoes"
      title="Fabricação de conexões"
      summary="Atendimento a partir de amostra, desenho, medidas ou referência, sujeito à avaliação da equipe."
      bullets={[
        "Avaliação a partir de modelo, desenho, medidas ou foto",
        "Útil para reposição e adaptação de rosca ou direção",
        "Complementa latão, adaptadores e terminais do catálogo",
        "Disponibilidade e prazo confirmados no atendimento",
      ]}
      requestTips={[
        "Amostra ou modelo de referência",
        "Desenho, croqui ou medidas principais",
        "Tipo de rosca, bitola e aplicação",
        "Fotos nítidas da conexão e do ponto de uso",
      ]}
      imageSrc="/media/servico-fabricacao-conexoes.jpg"
      imageAlt="Conexões hidráulicas e pneumáticas metálicas para venda e fabricação"
    />
  );
}
