import { ArtigosConhecimento } from "@/components/artigos-conhecimento";
import { PageHeader } from "@/components/page-header";

export function BaseConhecimentoPage() {
  return <div className="space-y-10 py-4 sm:py-8"><PageHeader title="Base de conhecimento" description="Respostas rápidas sobre os serviços de Gente e Gestão." /><ArtigosConhecimento /></div>;
}
