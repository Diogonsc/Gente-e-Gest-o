import { useState } from "react";
import { BriefcaseBusiness, CalendarDays, GraduationCap, HeartHandshake, Package, PartyPopper, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FormularioSolicitacao } from "@/components/formulario-solicitacao";

const tipos = [
  { id: "ferias", titulo: "Solicitação de férias", descricao: "Planeje seu período de descanso.", icon: CalendarDays },
  { id: "porta-aberta", titulo: "Porta Aberta", descricao: "Compartilhe uma manifestação.", icon: HeartHandshake },
  { id: "desenvolvimento", titulo: "Desenvolvimento de pessoas", descricao: "Solicite apoio ao seu desenvolvimento.", icon: GraduationCap },
  { id: "manutencao", titulo: "Manutenção", descricao: "Solicitações feitas pelo gestor da área.", icon: Wrench },
  { id: "compras", titulo: "Compras e materiais", descricao: "Solicitações feitas pelo gestor da área.", icon: Package },
  { id: "vagas", titulo: "Abertura de vagas", descricao: "Solicitações feitas pelo gestor da área.", icon: BriefcaseBusiness },
  { id: "eventos", titulo: "Eventos internos", descricao: "Solicitações feitas pelo gestor da área.", icon: PartyPopper },
];

export function TiposSolicitacao() {
  const [selecionado, setSelecionado] = useState<string | null>(null);
  const tipo = tipos.find((item) => item.id === selecionado);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold">Escolha o tipo de solicitação</h2>
        <p className="mt-1 text-sm text-muted-foreground">Selecione o assunto que melhor atende à sua necessidade.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {tipos.map(({ id, titulo, descricao, icon: Icon }) => (
          <Card key={id} className={`rounded-2xl border py-0 ring-0 transition-colors ${selecionado === id ? "border-primary" : "hover:border-primary"}`}>
            <CardContent className="flex h-full flex-wrap items-center gap-4 p-5">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-foreground" aria-hidden="true"><Icon className="size-5" /></div>
              <div className="min-w-0 flex-1"><h3 className="font-semibold">{titulo}</h3><p className="mt-1 text-sm text-muted-foreground">{descricao}</p></div>
              <Button type="button" size="sm" className="ml-auto" variant={selecionado === id ? "default" : "outline"} aria-pressed={selecionado === id} aria-label={`Selecionar ${titulo}`} onClick={() => setSelecionado(id)}>{selecionado === id ? "Selecionado" : "Selecionar"}</Button>
            </CardContent>
          </Card>
        ))}
      </div>
      {tipo && (
        <FormularioSolicitacao key={tipo.id} tipo={tipo.id} titulo={tipo.titulo} />
      )}
    </div>
  );
}
