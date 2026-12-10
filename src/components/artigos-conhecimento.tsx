import { useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Input } from "@/components/ui/input";

const artigos = [
  {
    title: "Férias: regras de solicitação",
    items: [
      "As férias devem ser solicitadas com antecedência mínima de 60 dias da data prevista para o início, para permitir o planejamento da operação e da equipe.",
      "A programação depende da aprovação do gestor imediato e da validação do RH.",
      "As férias são usufruídas em 30 dias corridos, 15 + 15 dias ou 20 dias corridos com venda de 10 dias (abono pecuniário), respeitando a legislação vigente. A venda de dias deve ser pedida até 15 dias antes do fim do período aquisitivo.",
      "Solicitações fora do prazo podem ter o atendimento comprometido, ficando sujeitas à disponibilidade operacional e à aprovação da empresa.",
      "Em períodos críticos da operação, como alta demanda, inventários, auditorias ou outras necessidades do negócio, as férias podem ser reprogramadas mediante alinhamento entre a empresa e o colaborador.",
    ],
    paragraphs: ["A comunicação de aprovação no Gente+ não substitui o aviso formal de férias nem os demais documentos trabalhistas."],
  },
  {
    title: "Como abrir e acompanhar uma solicitação",
    items: [
      'Clique em "Nova solicitação" ou em um dos cards da página inicial.',
      "Escolha o assunto e preencha só o necessário — formulários longos são divididos em etapas e você pode salvar um rascunho.",
      "Ao enviar, você recebe um número de protocolo.",
      'Acompanhe em "Minhas solicitações". Se a Gente & Gestão pedir alguma informação, a solicitação aparece como "Aguardando sua resposta".',
      "Você pode cancelar uma solicitação ainda não concluída, informando o motivo.",
    ],
    paragraphs: [],
  },
  {
    title: "Quem abre cada tipo de pedido",
    paragraphs: [
      "Manutenção, Compras e Materiais, Abertura de Vagas e Eventos Internos são solicitados pelo gestor da área.",
      "Porta Aberta, Desenvolvimento de Pessoas e Solicitação de Férias podem ser abertos por qualquer colaborador.",
      "Situações que representem risco imediato à segurança devem ser comunicadas imediatamente ao RH.",
    ],
  },
  {
    title: "Porta Aberta: como funciona o sigilo",
    paragraphs: [
      "Você pode se identificar ou enviar sem identificação. Sem identificação, seu nome não é registrado no chamado e você acompanha pelo protocolo e por uma senha que você mesmo cria. Após 2 tentativas erradas, a consulta fica bloqueada por 30 minutos.",
      "Não é possível garantir anonimato absoluto: detalhes do relato (setor, datas, pessoas envolvidas) ou metadados de arquivos podem permitir identificação indireta.",
      "As manifestações ficam em uma caixa restrita, fora do Kanban, e gestores não têm acesso a elas.",
      'Toda manifestação recebe resposta da Gente & Gestão. Sem identificação, você lê e responde pelo menu "Acompanhar manifestação", com o protocolo e o código.',
    ],
  },
  {
    title: "Desenvolvimento de Pessoas: critérios e prazos",
    paragraphs: [
      "Formações de longa duração: mínimo de 12 meses de empresa, contrato ativo e fora da experiência, sem medidas disciplinares nos últimos 12 meses, desempenho positivo e aprovação prévia do gestor. Prazo de referência: até 23 dias úteis.",
      "Eventos pontuais: mínimo de 4 meses de empresa, contrato ativo e fora da experiência, sem medidas disciplinares nos últimos 4 meses, sem restrição de desempenho documentada e aprovação do gestor.",
      "A elegibilidade é conferida pelo RH no cadastro funcional. Quando um critério não é atendido, a solicitação segue para análise — não há recusa automática.",
    ],
  },
];

export function ArtigosConhecimento() {
  const [busca, setBusca] = useState("");
  const termo = busca.trim().toLocaleLowerCase("pt-BR");
  const resultados = artigos.filter((artigo) => [artigo.title, ...(artigo.items ?? []), ...artigo.paragraphs].join(" ").toLocaleLowerCase("pt-BR").includes(termo));

  return (
    <div className="space-y-6">
      <div className="relative max-w-xl"><Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" /><Input className="h-11 pl-10" aria-label="Pesquisar na base de conhecimento" placeholder="Pesquisar por assunto ou palavra-chave" value={busca} onChange={(event) => setBusca(event.target.value)} /></div>
      <p className="text-sm text-muted-foreground" aria-live="polite">{resultados.length} {resultados.length === 1 ? "artigo encontrado" : "artigos encontrados"}</p>
      <div className="grid gap-4">
        {resultados.map((artigo) => (
          <Card key={artigo.title} className="rounded-2xl border py-0 ring-0 transition-colors hover:border-primary">
            <Collapsible>
              <CollapsibleTrigger className="group flex w-full items-center justify-between gap-4 rounded-xl p-5 text-left text-sm font-semibold outline-none hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring">
                {artigo.title}<ChevronDown aria-hidden="true" className="size-4 shrink-0 text-muted-foreground transition-transform group-data-panel-open:rotate-180" />
              </CollapsibleTrigger>
              <CollapsibleContent>
                <CardContent className="space-y-4 pb-5 text-sm leading-relaxed text-muted-foreground">
                  {artigo.items && <ol className="list-decimal space-y-2 pl-5">{artigo.items.map((item) => <li key={item}>{item}</li>)}</ol>}
                  {artigo.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </CardContent>
              </CollapsibleContent>
            </Collapsible>
          </Card>
        ))}
      </div>
      {resultados.length === 0 && <p className="rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">Nenhum artigo encontrado. Tente outro termo.</p>}
    </div>
  );
}
