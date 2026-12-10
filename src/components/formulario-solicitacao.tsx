import { Info } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Campo = {
  nome: string;
  rotulo: string;
  tipo?: "text" | "date" | "number" | "textarea";
  placeholder?: string;
  obrigatorio?: boolean;
  dica?: string;
};

const formularios: Record<string, { descricao: string; campos: Campo[] }> = {
  ferias: {
    descricao: "Informe o período pretendido para suas férias.",
    campos: [
      { nome: "inicio", rotulo: "Data de início", tipo: "date", obrigatorio: true },
      { nome: "fim", rotulo: "Data de término", tipo: "date", obrigatorio: true },
      { nome: "observacoes", rotulo: "Observações", tipo: "textarea", placeholder: "Inclua informações que ajudem na análise, como a intenção de vender dias." },
    ],
  },
  "porta-aberta": {
    descricao: "Descreva sua manifestação com as informações que considerar necessárias.",
    campos: [
      { nome: "assunto", rotulo: "Assunto", placeholder: "Informe o assunto da manifestação", obrigatorio: true },
      { nome: "relato", rotulo: "Manifestação", tipo: "textarea", placeholder: "Descreva sua manifestação", obrigatorio: true },
    ],
  },
  desenvolvimento: {
    descricao: "Conte qual é a oportunidade de desenvolvimento e como ela contribui para seu trabalho.",
    campos: [
      { nome: "atividade", rotulo: "Curso, formação ou evento", obrigatorio: true },
      { nome: "instituicao", rotulo: "Instituição ou organizador", obrigatorio: true },
      { nome: "inicio", rotulo: "Data de início", tipo: "date", obrigatorio: true },
      { nome: "valor", rotulo: "Valor estimado (R$)", tipo: "number" },
      { nome: "justificativa", rotulo: "Justificativa", tipo: "textarea", placeholder: "Descreva os objetivos e benefícios esperados", obrigatorio: true },
    ],
  },
  manutencao: {
    descricao: "Informe o local e descreva a necessidade de manutenção.",
    campos: [
      { nome: "local", rotulo: "Local", obrigatorio: true },
      { nome: "descricao", rotulo: "O que precisa de manutenção?", tipo: "textarea", obrigatorio: true },
    ],
  },
  compras: {
    descricao: "Descreva os materiais ou serviços necessários.",
    campos: [
      { nome: "item", rotulo: "Item ou serviço", obrigatorio: true },
      { nome: "quantidade", rotulo: "Quantidade", tipo: "number" },
      { nome: "detalhes", rotulo: "Detalhes e justificativa", tipo: "textarea", obrigatorio: true },
    ],
  },
  vagas: {
    descricao: "Apresente as informações iniciais sobre a vaga.",
    campos: [
      { nome: "cargo", rotulo: "Cargo", obrigatorio: true },
      { nome: "area", rotulo: "Área", obrigatorio: true },
      { nome: "justificativa", rotulo: "Justificativa e perfil desejado", tipo: "textarea", obrigatorio: true },
    ],
  },
  eventos: {
    descricao: "Compartilhe os detalhes iniciais do evento interno.",
    campos: [
      { nome: "evento", rotulo: "Nome do evento", obrigatorio: true },
      { nome: "data", rotulo: "Data prevista", tipo: "date", obrigatorio: true },
      { nome: "local", rotulo: "Local previsto" },
      { nome: "detalhes", rotulo: "Objetivo e detalhes", tipo: "textarea", obrigatorio: true },
    ],
  },
};

export function FormularioSolicitacao({ tipo, titulo }: { tipo: string; titulo: string }) {
  const formulario = formularios[tipo];
  if (!formulario) return null;

  return (
    <Card className="max-w-3xl rounded-2xl border ring-0">
      <CardHeader className="gap-2">
        <CardTitle className="text-lg font-semibold">{titulo}</CardTitle>
        <CardDescription>{formulario.descricao} Campos com * são obrigatórios.</CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-6" onSubmit={(event) => event.preventDefault()}>
          <Alert><Info /><AlertTitle>Envio ainda indisponível</AlertTitle><AlertDescription>Você pode conhecer os campos, mas os dados não serão salvos nem enviados. Não informe dados pessoais ou sensíveis por enquanto.</AlertDescription></Alert>
          {tipo === "ferias" && <p className="text-sm text-muted-foreground">Consulte as regras e os prazos na base de conhecimento antes de solicitar suas férias.</p>}
          {tipo === "porta-aberta" && <p className="text-sm text-muted-foreground">As opções de identificação e acompanhamento serão disponibilizadas quando o envio estiver integrado.</p>}
          <div className="grid gap-5 sm:grid-cols-2">
            {formulario.campos.map((campo) => {
              const id = `${tipo}-${campo.nome}`;
              const props = { id, name: campo.nome, required: campo.obrigatorio, placeholder: campo.placeholder };
              return (
                <div key={campo.nome} className={campo.tipo === "textarea" ? "space-y-2 sm:col-span-2" : "space-y-2"}>
                  <Label htmlFor={id}>{campo.rotulo}{campo.obrigatorio && " *"}</Label>
                  {campo.tipo === "textarea" ? <Textarea {...props} /> : <Input {...props} className="h-11" type={campo.tipo ?? "text"} min={campo.tipo === "number" ? 0 : undefined} step={campo.nome === "valor" ? "0.01" : undefined} />}
                  {campo.dica && <p className="text-xs text-muted-foreground">{campo.dica}</p>}
                </div>
              );
            })}
          </div>
          <Button type="submit" size="lg" disabled>Enviar solicitação</Button>
        </form>
      </CardContent>
    </Card>
  );
}
