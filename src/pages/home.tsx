import { CardSolicitacao } from "@/components/card-solicitacao";
import { AcompanhamentoHome } from "@/components/acompanhamento-home";
import { PageHeader } from "@/components/page-header";
import PortaIcon from "@/assets/ic-porta.png";
import DesenvolvimentoIcon from "@/assets/ic-dev.png";
import SolicitaFeriasIcon from "@/assets/ic-ferias.png";

const servicos = [
  {
    title: "Porta Aberta",
    description:
      "Um espaço para ouvir você.",
    buttonText: "Acompanhar",
    to: "/acompanhar-manifestacoes",
    icon: PortaIcon,
  },
  {
    title: "Desenvolvimento de pessoas",
    description:
      "Invista no seu crescimento profissional.",
    buttonText: "Explorar",
    to: "/desenvolvimento-pessoas",
    icon: DesenvolvimentoIcon,
  },
  {
    title: "Solicitação de férias",
    description: "Planeje seu descanso e solicite suas férias.",
    buttonText: "Solicitar",
    to: "/nova-solicitacao",
    icon: SolicitaFeriasIcon,
  },
];

export function HomePage() {
  return (
    <div className="py-4 sm:py-8">
      <PageHeader title="Como podemos ajudar você?" description="Encontre serviços e informações para seu dia a dia." />
      <section className="mt-10" aria-labelledby="servicos-title">
        <h2 id="servicos-title" className="mb-4 text-lg font-semibold">
          Serviços para você
        </h2>
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
          {servicos.map((servico) => (
            <CardSolicitacao
              key={servico.title}
              {...servico}
              icon={
                <img
                  src={servico.icon}
                  alt=""
                  className="max-h-full max-w-full object-contain"
                />
              }
            />
          ))}
        </div>
      </section>
      <section className="mt-10" aria-label="Acompanhamento e informações">
        <AcompanhamentoHome />
      </section>
    </div>
  );
}
