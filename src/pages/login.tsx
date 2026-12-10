import { SignIn } from "@/components/auth/sign-in";

import Logo from "@/assets/logo-login.png";

export function Login() {
  return (
    <main
      className="
        grid min-h-dvh w-full
        bg-background text-foreground
        lg:grid-cols-[60%_40%]
      "
    >
      {/* Coluna institucional */}
      <aside
        aria-label="Gente+ — Central de Gente e Gestão"
        className="
          relative hidden min-h-dvh
          overflow-hidden bg-neutral-950
          lg:block
        "
      >
        <img
          src={Logo}
          alt="Gente+ — Central de Gente e Gestão"
          fetchPriority="high"
          loading="eager"
          className="
            absolute inset-0
            size-full object-cover object-center
          "
        />
      </aside>

      {/* Coluna de autenticação */}
      <section
        aria-label="Autenticação"
        className="
          relative flex min-h-dvh
          flex-col bg-background
        "
      >
        {/* Cabeçalho */}

        {/* Conteúdo principal */}
        <div
          className="
            flex flex-1 items-center justify-center
            px-6 py-8 sm:px-12
            lg:px-10 xl:px-16
          "
        >
          <div className="w-full max-w-[420px]">
            {/* Identidade visual mobile */}
            <div className="mb-10 lg:hidden">
              <div
                className="
                  inline-flex items-center
                  text-4xl font-bold tracking-tight
                "
              >
                Gente
                <span className="text-primary">+</span>
              </div>

              <p className="mt-1 text-sm text-muted-foreground">
                Central de Gente &amp; Gestão
              </p>
            </div>

            <SignIn />
          </div>
        </div>

        {/* Rodapé */}
        <footer
          className="
            px-6 py-6 text-center
            text-xs text-muted-foreground
          "
        >
          <p>
            © {new Date().getFullYear()} Gente+. Todos os direitos reservados.
          </p>
        </footer>
      </section>
    </main>
  );
}
