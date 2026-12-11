import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Anthropic Field-Journal Button Primitives
 * - Filled Ivory Button: #faf9f5 fill, #141413 text, signature bottom-only 8px radius (top sharp)
 * - Clay Filled Button: single consequential chromatic CTA (#d97757 -> #c6613f), bottom-only 8px radius
 * - Outlined Dark Button: transparent, #faf9f5 text, 1px #87867f border, 12px radius
 * - Ink Filled Button: #141413 fill, #faf9f5 text, bottom-only 8px radius
 * - Text Link Button: transparent, #141413 text, 0px radius, underline on hover
 */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-[family-name:var(--font-editorial-sans)] font-medium transition-[background-color,color,border-color,transform] duration-150 ease-out active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cursor-pointer",
  {
    variants: {
      variant: {
        // Single consequential primary CTA — Clay (#d97757 with #141413 Slate Dark ink = 6.7:1 WCAG AAA contrast)
        default:
          "bg-[var(--color-clay)] text-[var(--color-slate-dark)] font-semibold rounded-t-none rounded-b-[8px] hover:bg-[var(--color-clay-deep)] hover:text-[var(--color-ivory-light)]",
        // Primary editorial action on parchment — Filled Ivory Button (signature bottom-only 8px radius)
        ivory:
          "bg-[var(--color-ivory-light)] text-[var(--color-slate-dark)] rounded-t-none rounded-b-[8px] hover:bg-[var(--color-oat-warm)]",
        // Strong slate action on parchment — Slate Dark with bottom-only 8px radius
        ink: "bg-[var(--color-slate-dark)] text-[var(--color-ivory-light)] rounded-t-none rounded-b-[8px] hover:bg-[#2c2c29]",
        // Secondary warm surface
        surface:
          "bg-[var(--color-oat-warm)] text-[var(--color-slate-dark)] rounded-t-none rounded-b-[8px] hover:bg-[var(--color-stone)]",
        // Alias kept for paper-on-dark surfaces
        paper:
          "bg-[var(--color-ivory-light)] text-[var(--color-slate-dark)] rounded-t-none rounded-b-[8px] hover:bg-[var(--color-manilla)]",
        // Outlined Dark Button (1px #87867f border, 12px radius)
        outlinedDark:
          "bg-transparent text-[var(--color-ivory-light)] border border-[var(--color-cloud-dark)] rounded-[12px] hover:border-[var(--color-ivory-light)]",
        // Outlined Light Button (1px #87867f border, 12px radius)
        outlined:
          "bg-transparent text-[var(--color-slate-dark)] border border-[var(--color-cloud-dark)] rounded-[12px] hover:bg-[var(--color-ivory-light)]",
        // Text Link Button (0px radius, no fill)
        ghost:
          "bg-transparent text-[var(--color-slate-dark)] rounded-none hover:underline underline-offset-4",
        link: "bg-transparent text-current rounded-none underline underline-offset-4 decoration-1 hover:opacity-75 p-0 h-auto",
      },
      size: {
        default: "min-h-11 px-[26px] py-[11px] type-ui",
        sm: "min-h-10 px-4 py-2 type-small",
        lg: "min-h-12 px-[31px] py-[12px] type-ui font-medium",
        icon: "size-11 rounded-[12px]",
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
