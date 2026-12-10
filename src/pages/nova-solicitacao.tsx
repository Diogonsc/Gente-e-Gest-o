import { PageHeader } from "@/components/page-header";
import { TiposSolicitacao } from "@/components/tipos-solicitacao";

export function NovaSolicitacaoPage() {
  return (
    <div className="space-y-10 py-4 sm:py-8">
      <PageHeader title="Nova solicitação" description="Encontre o serviço que você precisa para começar." />
      <TiposSolicitacao />
    </div>
  );
}
