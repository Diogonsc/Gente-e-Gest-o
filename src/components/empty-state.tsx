import type { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";

export function EmptyState({ icon, title, description }: { icon: ReactNode; title: string; description: string }) {
  return (
    <Card className="border border-dashed bg-transparent py-0 ring-0">
      <CardContent className="flex flex-col items-center gap-2 px-6 py-10 text-center">
        <div className="mb-1 rounded-full bg-muted p-3 text-muted-foreground" aria-hidden="true">{icon}</div>
        <p className="font-medium">{title}</p>
        <p className="max-w-sm text-sm text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
