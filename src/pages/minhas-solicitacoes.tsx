import { ClipboardList, Plus, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { PageHeader } from "@/components/page-header";
import { EmptyState } from "@/components/empty-state";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export function MinhasSolicitacoesPage() {
  const navigate = useNavigate();
  return (
    <div className="space-y-10 py-4 sm:py-8">
      <PageHeader title="Minhas solicitações" description="Acompanhe o andamento, responda pedidos de informação e consulte seu histórico." action={<Button size="lg" onClick={() => navigate("/nova-solicitacao")}><Plus /> Nova solicitação</Button>} />
      <Card className="rounded-2xl border ring-0">
        <CardContent className="space-y-5">
          <div className="relative max-w-xl">
            <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input className="h-11 pl-10" aria-label="Buscar por protocolo ou assunto" placeholder="Buscar por protocolo ou assunto" disabled />
          </div>
          <EmptyState icon={<ClipboardList className="size-5" />} title="Solicitações indisponíveis" description="A consulta ao histórico ainda não está disponível." />
        </CardContent>
      </Card>
    </div>
  );
}
