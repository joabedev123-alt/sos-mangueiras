import type { Metadata } from "next";
import { ServiceDetail } from "@/components/ServiceDetail";

export const metadata: Metadata = {
  title: "Torno e solda",
  description:
    "Serviços de torno e solda na SOS. Envie uma foto e explique o que precisa ser feito para avaliação.",
  alternates: { canonical: "/servicos/torno-e-solda" },
};

export default function TornoSoldaPage() {
  return (
    <ServiceDetail
      slug="torno-e-solda"
      title="Torno e solda"
      summary="Atendimento conforme a peça e o serviço necessário, com avaliação por demanda."
      bullets={[
        "Avaliação sob consulta conforme a peça e o material",
        "Apoio a manutenção e adaptações pontuais",
        "Indicado para usinagem ou solda sob demanda",
        "Escopo confirmado caso a caso com a equipe",
      ]}
      requestTips={[
        "Foto da peça em bons ângulos",
        "Explicação do que precisa ser feito",
        "Material, dimensões aproximadas e quantidade",
        "Desenho ou amostra, se houver",
      ]}
      imageSrc="/media/produto-valvula.jpg"
      imageAlt="Componente metálico típico de demandas de torno e solda"
    />
  );
}
