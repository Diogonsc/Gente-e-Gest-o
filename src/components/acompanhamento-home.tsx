import { GraduationCap } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { PainelHome } from "@/components/painel-home";

interface ItemPainel {
  id: string;
  descricao: string;
}

interface AcompanhamentoHomeProps {
  solicitacoes?: ItemPainel[];
  pendencias?: ItemPainel[];
  atualizacoes?: ItemPainel[];
}

export function AcompanhamentoHome({ solicitacoes, pendencias, atualizacoes }: AcompanhamentoHomeProps) {
  const navigate = useNavigate();
  const paineis = [
    { title: "Minhas solicitações em aberto", emptyMessage: "Você não tem solicitações em aberto.", items: solicitacoes },
    { title: "Aguardando sua resposta", emptyMessage: "Nenhum pedido de informação pendente.", items: pendencias },
    { title: "Últimas atualizações", emptyMessage: "Sem atualizações recentes.", items: atualizacoes },
  ];

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {paineis.map(({ title, emptyMessage, items }) => (
        <PainelHome key={title} title={title} emptyMessage={items ? emptyMessage : "Dados ainda não disponíveis."}>
          {items && items.length > 0 ? (
            <ul className="divide-y rounded-xl border">
              {items.map((item) => <li key={item.id} className="p-3 text-sm">{item.descricao}</li>)}
            </ul>
          ) : null}
        </PainelHome>
      ))}
      <PainelHome title="Política de Desenvolvimento de Pessoas">
        <p className="text-sm text-muted-foreground">Quer investir em um curso, formação ou evento? Acesse a base de conhecimento e consulte as informações disponíveis.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button type="button" onClick={() => navigate("/base-conhecimento")}>
            <GraduationCap aria-hidden="true" /> Base de conhecimento
          </Button>
          <Button type="button" variant="outline" onClick={() => navigate("/nova-solicitacao")}>
            Nova solicitação
          </Button>
        </div>
      </PainelHome>
    </div>
  );
}
