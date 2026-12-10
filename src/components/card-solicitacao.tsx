import type { ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface CardSolicitacaoProps {
  icon: ReactNode;
  title: string;
  description: string;
  buttonText: string;
  to: string;
}

export function CardSolicitacao({
  icon,
  title,
  description,
  buttonText,
  to,
}: CardSolicitacaoProps) {
  const navigate = useNavigate();

  return (
    <article className="flex h-40 min-w-0 items-center gap-3 rounded-2xl border bg-card p-3 shadow-sm transition-colors hover:border-primary sm:gap-4 sm:p-5">
      <div
        className="flex size-10 shrink-0 items-center justify-center sm:size-14"
        aria-hidden="true"
      >
        {icon}
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-center self-stretch  pl-3 sm:pl-4">
        <h3 className="text-sm font-bold uppercase leading-tight sm:text-base">
          {title}
        </h3>
        <div aria-hidden="true" className="mt-3 flex items-center gap-1">
          <span className="h-px w-5 bg-tertiary sm:w-8" />
          <span className="size-2 rounded-full bg-primary" />
          <span className="size-2 rounded-full bg-primary" />
          <span className="size-2 rounded-full bg-primary" />
          <span className="h-px w-5 bg-tertiary sm:w-8" />
        </div>
      </div>
      <div className="flex w-[42%] min-w-0 flex-col items-start justify-center gap-2 self-stretch border-l pl-3 sm:pl-4">
        <p className="text-xs leading-snug text-muted-foreground sm:text-sm sm:leading-snug">
          {description}
        </p>
        <Button
          type="button"
          onClick={() => navigate(to)}
          aria-label={`${buttonText}: ${title}`}
          className="min-h-9 w-full px-3 text-xs font-semibold sm:text-sm"
        >
          {buttonText}
        </Button>
      </div>
    </article>
  );
}
