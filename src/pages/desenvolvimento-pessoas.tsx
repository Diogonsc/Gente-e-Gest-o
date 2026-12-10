import { GraduationCap } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { EmptyState } from "@/components/empty-state";
import { PoliticaDesenvolvimento } from "@/components/politica-desenvolvimento";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function DesenvolvimentoPessoasPage() {
  return (
    <div className="space-y-10 py-4 sm:py-8">
      <PageHeader title="Desenvolvimento de pessoas" description="Invista no seu crescimento profissional." />
      <PoliticaDesenvolvimento />
      <Card className="rounded-2xl border ring-0"><CardHeader><CardTitle className="text-lg font-semibold">Minhas solicitações de desenvolvimento</CardTitle></CardHeader><CardContent><EmptyState icon={<GraduationCap className="size-5" />} title="Solicitações indisponíveis" description="A consulta às solicitações de desenvolvimento ainda não está disponível." /></CardContent></Card>
    </div>
  );
}
