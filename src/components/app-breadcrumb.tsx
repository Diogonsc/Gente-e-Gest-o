import { Link, useLocation } from "react-router-dom";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

const pageTitles: Record<string, string> = {
  "/nova-solicitacao": "Nova solicitação",
  "/minhas-solicitacoes": "Minhas solicitações",
  "/desenvolvimento-pessoas": "Desenvolvimento de pessoas",
  "/acompanhar-manifestacoes": "Acompanhar manifestações",
  "/base-conhecimento": "Base de conhecimento",
};

export function AppBreadcrumb() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/+$/, "") || "/";
  const isHome = path === "/";
  const currentPage = pageTitles[path] ?? "Página não encontrada";

  return (
    <Breadcrumb aria-label="Navegação estrutural" className="min-w-0">
      <BreadcrumbList className="flex-nowrap">
        <BreadcrumbItem className="shrink-0">
          {isHome ? (
            <BreadcrumbPage>Início</BreadcrumbPage>
          ) : (
            <BreadcrumbLink render={<Link to="/" />}>Início</BreadcrumbLink>
          )}
        </BreadcrumbItem>
        {!isHome && (
          <>
            <BreadcrumbSeparator />
            <BreadcrumbItem className="min-w-0">
              <BreadcrumbPage className="truncate">{currentPage}</BreadcrumbPage>
            </BreadcrumbItem>
          </>
        )}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
