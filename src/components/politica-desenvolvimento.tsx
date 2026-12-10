import { FileText, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const modalidades = [
  { title: "Formações de longa duração", criterios: ["Mínimo de 12 meses de empresa", "Contrato ativo e fora do período de experiência", "Sem medidas disciplinares nos últimos 12 meses", "Avaliação de desempenho positiva", "Aprovação prévia do gestor"], prazo: "Conferência e pesquisa de mercado (5 dias úteis), gestor (5), RH (5), Diretoria quando aplicável (5) e formalização (3). Referência: até 23 dias úteis." },
  { title: "Eventos e treinamentos pontuais", criterios: ["Mínimo de 4 meses de empresa", "Contrato ativo e fora do período de experiência", "Sem medidas disciplinares nos últimos 4 meses", "Sem restrição de desempenho documentada", "Aprovação prévia do gestor"], prazo: "Solicitação simplificada, gestor (3 dias úteis), RH (2) e formalização (2). Após o evento, o conhecimento deve ser compartilhado em até 30 dias." },
];
const faixas = [
  { title: "Faixa A", descricao: "Pedido pela empresa ou alinhado a PDI aprovado pela Diretoria, com alta criticidade." },
  { title: "Faixa B", descricao: "Alinhamento claro com a função atual, com aprovação do gestor e do RH." },
  { title: "Iniciativa pessoal", descricao: "Interesse predominante do colaborador; custeio definido caso a caso pela Diretoria." },
];

export function PoliticaDesenvolvimento() {
  const navigate = useNavigate();
  return (
    <Card className="rounded-2xl border ring-0">
      <CardHeader className="gap-2"><CardTitle className="text-xl font-semibold">Política de desenvolvimento</CardTitle><CardDescription>Conheça os critérios e as etapas para solicitar apoio ao seu desenvolvimento.</CardDescription></CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          {modalidades.map((item) => <div key={item.title} className="space-y-3 rounded-xl bg-muted/60 p-5"><h3 className="font-semibold">{item.title}</h3><ul className="list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">{item.criterios.map((criterio) => <li key={criterio}>{criterio}</li>)}</ul><p className="text-sm font-medium">{item.prazo}</p></div>)}
        </div>
        <Separator />
        <div><h3 className="mb-3 font-semibold">Como os investimentos são classificados</h3><div className="grid gap-3 md:grid-cols-3">{faixas.map((faixa) => <div key={faixa.title} className="rounded-xl border p-4"><h4 className="text-sm font-semibold">{faixa.title}</h4><p className="mt-1 text-sm text-muted-foreground">{faixa.descricao}</p></div>)}</div></div>
        <p className="text-sm text-muted-foreground"><strong className="text-foreground">Alçada:</strong> até R$ 8.000,00, o RH pode aprovar dentro do orçamento e dos critérios. Acima desse valor, fora do orçamento ou para iniciativa pessoal, a decisão é da Diretoria. A priorização considera alinhamento estratégico, PDI aprovado, impacto coletivo e tempo de espera.</p>
        <div className="flex flex-wrap gap-3"><Button size="lg" onClick={() => navigate("/nova-solicitacao")}><Plus /> Nova solicitação</Button><Button size="lg" variant="outline" disabled><FileText /> PDF da política em preparação</Button></div>
      </CardContent>
    </Card>
  );
}
