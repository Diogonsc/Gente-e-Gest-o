import type { ReactNode } from "react";

interface PainelHomeProps {
  title: string;
  children?: ReactNode;
  emptyMessage?: string;
}

export function PainelHome({ title, children, emptyMessage }: PainelHomeProps) {
  return (
    <section className="rounded-2xl border bg-card p-4 sm:p-5">
      <h3 className="text-base font-semibold">{title}</h3>
      {children ? (
        <div className="mt-3">{children}</div>
      ) : (
        <div className="mt-3 flex min-h-20 items-center justify-center rounded-xl border border-dashed p-4 text-center text-sm text-muted-foreground">
          {emptyMessage}
        </div>
      )}
    </section>
  );
}
