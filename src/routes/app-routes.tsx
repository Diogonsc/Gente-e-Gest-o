import { Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";
import { AppLayout } from "@/components/app-layout";
import { hasDemoSession } from "@/lib/demo-session";

import { Login } from "@/pages/login";
import { HomePage } from "@/pages/home";
import { MinhasSolicitacoesPage } from "@/pages/minhas-solicitacoes";
import { DesenvolvimentoPessoasPage } from "@/pages/desenvolvimento-pessoas";
import { AcompanharManifestacoesPage } from "@/pages/acompanhar-manifestacoes";
import { BaseConhecimentoPage } from "@/pages/base-conhecimento";
import { NovaSolicitacaoPage } from "@/pages/nova-solicitacao";

function DemoRoutes() {
  const location = useLocation();

  if (!hasDemoSession()) {
    return <Navigate to="/login" replace state={{ from: location.pathname + location.search + location.hash }} />;
  }

  return <Outlet />;
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="login" element={<Login />} />
      <Route element={<DemoRoutes />}>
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
      </Route>
    </Routes>
  );
}
