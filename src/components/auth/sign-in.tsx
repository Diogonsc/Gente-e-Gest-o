import { LogIn } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { startDemoSession } from "@/lib/demo-session";
import LogoDarkMake from "@/assets/logo-make-dark.png";
import LogoLightMake from "@/assets/logo-make-light.png";
import LogoDarkMassy from "@/assets/logo-massy-dark.png";
import LogoLightMassy from "@/assets/logo-massy-light.png";

export function SignIn() {
  const navigate = useNavigate();
  const location = useLocation();

  function entrar() {
    startDemoSession();
    const from = location.state?.from;
    navigate(typeof from === "string" && from.startsWith("/") && !from.startsWith("//") ? from : "/", { replace: true });
  }

  return (
    <div className="w-full space-y-8">
      <div className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Central de Gente e Gestão</p>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Bem-vindo(a) de volta!</h1>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">Acesse a demonstração da Central de Gente &amp; Gestão para conhecer a aplicação.</p>
      </div>
      <Button type="button" onClick={entrar} className="h-12 w-full rounded-xl">
        <LogIn className="size-5" aria-hidden="true" /> Entrar
      </Button>
      <p className="text-center text-sm text-muted-foreground">Ambiente de demonstração. Nenhuma credencial é necessária.</p>
      <div className="flex items-center gap-4">
        <Separator className="flex-1" />
        <div className="flex shrink-0 items-center justify-center gap-6">
          <div>
            <img src={LogoDarkMake} alt="MAKE Consultores" className="block h-8 w-auto object-contain dark:hidden" />
            <img src={LogoLightMake} alt="MAKE Consultores" className="hidden h-8 w-auto object-contain dark:block" />
          </div>
          <Separator orientation="vertical" className="h-8!" />
          <div>
            <img src={LogoDarkMassy} alt="MASSY Smart Trading" className="block h-8 w-auto object-contain dark:hidden" />
            <img src={LogoLightMassy} alt="MASSY Smart Trading" className="hidden h-8 w-auto object-contain dark:block" />
          </div>
        </div>
        <Separator className="flex-1" />
      </div>
    </div>
  );
}
