import { Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "@/components/app-layout";

import { Login } from "@/pages/login";
import { HomePage } from "@/pages/home";
import { MinhasSolicitacoesPage } from "@/pages/minhas-solicitacoes";
import { DesenvolvimentoPessoasPage } from "@/pages/desenvolvimento-pessoas";
import { AcompanharManifestacoesPage } from "@/pages/acompanhar-manifestacoes";
import { BaseConhecimentoPage } from "@/pages/base-conhecimento";
import { NovaSolicitacaoPage } from "@/pages/nova-solicitacao";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="login" element={<Login />} />
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="/nova-solicitacao" element={<NovaSolicitacaoPage />} />
        <Route
          path="/minhas-solicitacoes"
          element={<MinhasSolicitacoesPage />}
        />
        <Route
          path="/desenvolvimento-pessoas"
          element={<DesenvolvimentoPessoasPage />}
        />
        <Route
          path="/acompanhar-manifestacoes"
          element={<AcompanharManifestacoesPage />}
        />
        <Route path="/base-conhecimento" element={<BaseConhecimentoPage />} />
        <Route path="*" element={<h1>Página não encontrada</h1>} />
      </Route>
    </Routes>
  );
}
