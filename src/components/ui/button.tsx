import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-strong)]",
        ink: "bg-[var(--ink)] text-[var(--bg)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]",
        surface:
          "bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-strong)]",
        paper:
          "bg-[var(--bg)] text-[var(--ink)] hover:bg-[var(--accent-ink)]",
        ghost:
          "bg-transparent text-current hover:bg-[var(--surface)]",
        link: "bg-transparent text-current underline underline-offset-4 decoration-2 hover:text-[var(--accent)] p-0 h-auto",
      },
      size: {
        default: "min-h-11 px-6 py-3 type-small",
        sm: "min-h-10 px-4 py-2 type-small",
        lg: "min-h-13 px-8 py-3.5 type-body",
        icon: "size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { buttonVariants };
