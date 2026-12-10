import { LockKeyhole, MessageSquareText } from "lucide-react";
import { Link } from "react-router-dom";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function AcompanharManifestacoesPage() {
  return (
    <div className="space-y-10 py-4 sm:py-8">
      <PageHeader title="Acompanhar manifestação" description="Consulte o retorno da sua manifestação no Porta Aberta." />
      <Card className="max-w-3xl rounded-2xl border ring-0">
        <CardHeader className="gap-3">
          <div className="flex size-11 items-center justify-center rounded-xl bg-primary/15 text-foreground"><MessageSquareText className="size-5" /></div>
          <CardTitle className="text-lg font-semibold">Consulta com protocolo</CardTitle>
          <CardDescription>Para manifestações sem identificação, informe o protocolo e a senha cadastrada no envio.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2"><Label htmlFor="protocolo">Protocolo</Label><Input id="protocolo" className="h-11" placeholder="GA-2026-00000" disabled /></div>
            <div className="space-y-2"><Label htmlFor="senha-manifestacao">Senha</Label><Input id="senha-manifestacao" className="h-11" type="password" disabled /></div>
          </div>
          <Button size="lg" disabled>Consultar manifestação</Button>
          <p className="flex items-start gap-2 text-sm text-muted-foreground"><LockKeyhole className="mt-1 size-4 shrink-0" />A consulta por protocolo ainda não está disponível.</p>
        </CardContent>
      </Card>
      <p className="text-sm text-muted-foreground">Identificou-se ao enviar? Acesse <Link className="font-medium text-foreground underline underline-offset-4" to="/minhas-solicitacoes">Minhas solicitações</Link>.</p>
    </div>
  );
}
