import * as React from "react";
import { Input as InputPrimitive } from "@base-ui/react/input";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const inputVariants = cva(
  [
    // Estrutura e dimensões
    "h-8 w-full min-w-0 rounded-lg px-2.5 py-1",

    // Aparência
    "border border-input bg-transparent text-base",
    "transition-colors outline-none",
    "placeholder:text-muted-foreground md:text-sm",

    // Upload de arquivos
    "file:inline-flex file:h-6 file:border-0",
    "file:bg-transparent file:text-sm",
    "file:font-medium file:text-foreground",

    // Estado de foco
    "focus-visible:ring-3",

    // Estado desabilitado
    "disabled:pointer-events-none",
    "disabled:cursor-not-allowed",
    "disabled:bg-input/50 disabled:opacity-50",

    // Estado de erro
    "aria-invalid:border-destructive",
    "aria-invalid:ring-3",
    "aria-invalid:ring-destructive/20",
    "aria-invalid:focus-visible:border-destructive",
    "aria-invalid:focus-visible:ring-destructive/20",

    // Tema escuro
    "dark:bg-input/30",
    "dark:disabled:bg-input/80",
    "dark:aria-invalid:border-destructive/50",
    "dark:aria-invalid:ring-destructive/40",
    "dark:aria-invalid:focus-visible:ring-destructive/40",
  ],
  {
    variants: {
      variant: {
        default: ["focus-visible:border-ring", "focus-visible:ring-ring/20"],

        primary: [
          "focus-visible:border-primary",
          "focus-visible:ring-primary/20",
        ],

        secondary: [
          "focus-visible:border-secondary",
          "focus-visible:ring-secondary/20",
        ],

        tertiary: [
          "focus-visible:border-tertiary",
          "focus-visible:ring-tertiary/20",
        ],
      },
    },

    defaultVariants: {
      variant: "default",
    },
  },
);

type InputProps = React.ComponentProps<"input"> &
  VariantProps<typeof inputVariants>;

function Input({ className, type, variant, ...props }: InputProps) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      data-variant={variant ?? "default"}
      className={cn(inputVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Input, inputVariants };
export type { InputProps };
