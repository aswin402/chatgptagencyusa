import * as React from "react";
import { cn } from "@/lib/utils";

export function Input({
  className,
  type = "text",
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "w-full min-h-12 rounded-[12px] border border-[var(--color-stone)] bg-[var(--color-ivory-light)] px-4 py-3 font-[family-name:var(--font-editorial-sans)] text-[15px] text-[var(--color-slate-dark)] placeholder:text-[var(--color-cloud-dark)] transition-colors duration-150 focus-visible:border-[var(--color-slate-dark)] focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-[var(--color-clay-deep)]",
        className
      )}
      {...props}
    />
  );
}

export function Textarea({
  className,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "w-full min-h-32 rounded-[12px] border border-[var(--color-stone)] bg-[var(--color-ivory-light)] px-4 py-3 font-[family-name:var(--font-editorial-serif)] text-[18px] text-[var(--color-slate-dark)] placeholder:text-[var(--color-cloud-dark)] transition-colors duration-150 focus-visible:border-[var(--color-slate-dark)] focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-[var(--color-clay-deep)]",
        className
      )}
      {...props}
    />
  );
}

export function Label({
  className,
  ...props
}: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      data-slot="label"
      className={cn(
        "block type-small font-medium text-[var(--color-slate-dark)]",
        className
      )}
      {...props}
    />
  );
}
