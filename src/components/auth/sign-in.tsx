import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { z } from "zod";

import LogoDarkMake from "@/assets/logo-make-dark.png";
import LogoLightMake from "@/assets/logo-make-light.png";
import LogoDarkMassy from "@/assets/logo-massy-dark.png";
import LogoLightMassy from "@/assets/logo-massy-light.png";

import {
  AlertCircle,
  Eye,
  EyeOff,
  LoaderCircle,
  LockKeyhole,
  LogIn,
  Mail,
  ShieldCheck,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription } from "@/components/ui/alert";

/* Validação do formulário */

const signInSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Informe seu e-mail.")
    .email("Informe um e-mail válido."),

  password: z.string().min(1, "Informe sua senha."),

  rememberMe: z.boolean(),
});

type SignInFormData = z.infer<typeof signInSchema>;

/* Ícone Microsoft */

function MicrosoftIcon() {
  return (
    <svg viewBox="0 0 23 23" className="size-5 shrink-0" aria-hidden="true">
      <path fill="#F25022" d="M0 0h11v11H0z" />
      <path fill="#7FBA00" d="M12 0h11v11H12z" />
      <path fill="#00A4EF" d="M0 12h11v11H0z" />
      <path fill="#FFB900" d="M12 12h11v11H12z" />
    </svg>
  );
}

export function SignIn() {
  const [showPassword, setShowPassword] = useState(false);

  const [serverError, setServerError] = useState<string | null>(null);

  const [isMicrosoftLoading, setIsMicrosoftLoading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<SignInFormData>({
    resolver: zodResolver(signInSchema),

    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },

    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const rememberMe = watch("rememberMe");

  const isBusy = isSubmitting || isMicrosoftLoading;

  /* Autenticação convencional */

  async function onSubmit(data: SignInFormData) {
    setServerError(null);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        credentials: "include",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          email: data.email,
          password: data.password,
          rememberMe: data.rememberMe,
        }),
      });

      if (response.status === 401 || response.status === 403) {
        setServerError("E-mail ou senha incorretos. Verifique seus dados.");

        return;
      }

      if (response.status === 429) {
        setServerError(
          "Muitas tentativas de acesso. Aguarde alguns instantes.",
        );

        return;
      }

      if (!response.ok) {
        throw new Error("Authentication failed");
      }

      window.location.replace("/dashboard");
    } catch {
      setServerError("Não foi possível acessar sua conta. Tente novamente.");
    }
  }

  /* Autenticação Microsoft */

  function handleMicrosoftSignIn() {
    setServerError(null);
    setIsMicrosoftLoading(true);

    window.location.assign("/api/auth/microsoft");
  }

  return (
    <div className="w-full space-y-8">
      {/* Apresentação */}

      <div className="space-y-2">
        <h1
          className="
            text-2xl font-semibold
            tracking-tight sm:text-3xl
          "
        >
          Bem-vindo(a) de volta! <span aria-hidden="true">👋</span>
        </h1>

        <p
          className="
            text-sm leading-relaxed
            text-muted-foreground
            sm:text-base
          "
        >
          Acesse a Central de Gente &amp; Gestão para continuar.
        </p>
      </div>

      {/* Erros de autenticação */}

      {serverError && (
        <Alert variant="destructive" role="alert">
          <AlertCircle className="size-4" />

          <AlertDescription>{serverError}</AlertDescription>
        </Alert>
      )}

      {/* Formulário */}

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        aria-busy={isSubmitting}
        className="space-y-6"
      >
        {/* E-mail */}

        <div className="space-y-2">
          <Label htmlFor="email" className="text-sm font-medium">
            E-mail
          </Label>

          <div className="relative">
            <Mail
              aria-hidden="true"
              className="
                pointer-events-none
                absolute left-3.5 top-1/2
                size-5 -translate-y-1/2
                text-muted-foreground
              "
            />

            <Input
              id="email"
              type="email"
              placeholder="Digite seu e-mail"
              autoComplete="username"
              autoCapitalize="none"
              spellCheck={false}
              disabled={isBusy}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
              className="
                h-12 rounded-xl
                pl-11 pr-4 text-base
              "
              {...register("email")}
            />
          </div>

          {errors.email && (
            <p
              id="email-error"
              role="alert"
              className="text-sm text-destructive"
            >
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Senha */}

        <div className="space-y-2">
          <Label htmlFor="password" className="text-sm font-medium">
            Senha
          </Label>

          <div className="relative">
            <LockKeyhole
              aria-hidden="true"
              className="
                pointer-events-none
                absolute left-3.5 top-1/2
                size-5 -translate-y-1/2
                text-muted-foreground
              "
            />

            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Digite sua senha"
              autoComplete="current-password"
              disabled={isBusy}
              aria-invalid={!!errors.password}
              aria-describedby={errors.password ? "password-error" : undefined}
              className="
                h-12 rounded-xl
                pl-11 pr-12 text-base
              "
              {...register("password")}
            />

            <Button
              type="button"
              variant="ghost"
              size="icon"
              disabled={isBusy}
              aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
              aria-controls="password"
              aria-pressed={showPassword}
              onClick={() => setShowPassword((value) => !value)}
              className="
                absolute right-1 top-1/2
                size-10 -translate-y-1/2
                text-muted-foreground
              "
            >
              {showPassword ? (
                <EyeOff className="size-5" />
              ) : (
                <Eye className="size-5" />
              )}
            </Button>
          </div>

          {errors.password && (
            <p
              id="password-error"
              role="alert"
              className="text-sm text-destructive"
            >
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Preferências de acesso */}

        <div
          className="
            flex flex-wrap items-center
            justify-between gap-3
          "
        >
          <div className="flex items-center gap-2">
            <Checkbox
              id="remember-me"
              checked={rememberMe}
              disabled={isBusy}
              onCheckedChange={(checked) =>
                setValue("rememberMe", checked === true)
              }
              className="size-[18px]"
            />

            <Label
              htmlFor="remember-me"
              className="
                cursor-pointer
                text-sm font-normal
              "
            >
              Lembrar meu acesso
            </Label>
          </div>

          <a
            href="/forgot-password"
            className="
              rounded-sm text-sm font-medium
              text-foreground underline-offset-4
              hover:underline
              focus-visible:outline-2
              focus-visible:outline-ring
            "
          >
            Esqueceu sua senha?
          </a>
        </div>

        {/* Botão principal */}

        <Button
          type="submit"
          disabled={isBusy}
          className="
            h-12 w-full
          "
        >
          {isSubmitting ? (
            <>
              <LoaderCircle
                className="size-5 animate-spin"
                aria-hidden="true"
              />
              Autenticando...
            </>
          ) : (
            <>
              <LogIn className="size-5" aria-hidden="true" />
              Entrar
            </>
          )}
        </Button>
      </form>

      {/* Separador */}

      {/* Empresas do grupo */}
      <div className="flex items-center gap-4">
        <Separator className="flex-1" />

        <div className="flex shrink-0 items-center justify-center gap-6">
          {/* Logo MAKE */}
          <div className="flex items-center justify-center">
            <img
              src={LogoDarkMake}
              alt="MAKE Consultores"
              className="block h-8 w-auto object-contain dark:hidden"
            />

            <img
              src={LogoLightMake}
              alt="MAKE Consultores"
              className="hidden h-8 w-auto object-contain dark:block"
            />
          </div>

          {/* Separador vertical */}
          <Separator orientation="vertical" className="h-8!" />

          {/* Logo MASSY */}
          <div className="flex items-center justify-center">
            <img
              src={LogoDarkMassy}
              alt="MASSY Smart Trading"
              className="block h-8 w-auto object-contain dark:hidden"
            />

            <img
              src={LogoLightMassy}
              alt="MASSY Smart Trading"
              className="hidden h-8 w-auto object-contain dark:block"
            />
          </div>
        </div>

        <Separator className="flex-1" />
      </div>

      {/* Autenticação corporativa */}

      <Button
        type="button"
        variant="outline"
        disabled={isBusy}
        onClick={handleMicrosoftSignIn}
        className="
          h-12 w-full rounded-xl
          border-input
          text-sm font-medium
          sm:text-base
        "
      >
        {isMicrosoftLoading ? (
          <>
            <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
            Redirecionando...
          </>
        ) : (
          <>
            <MicrosoftIcon />
            Entrar com Microsoft
          </>
        )}
      </Button>

      {/* Informação institucional */}

      <div
        className="
          flex items-center justify-center
          gap-3 border-t border-border
          pt-6
        "
      >
        <ShieldCheck
          className="
            size-6 shrink-0
            text-muted-foreground
          "
          aria-hidden="true"
        />

        <p
          className="
            max-w-[280px] text-xs
            leading-relaxed
            text-muted-foreground
          "
        >
          Utilize suas credenciais corporativas para acessar o ambiente Gente+.
        </p>
      </div>
    </div>
  );
}
