"use client";

import * as React from "react";
import * as SliderPrimitive from "@radix-ui/react-slider";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cn } from "@/lib/utils";

export function Slider({
  className,
  ...props
}: React.ComponentProps<typeof SliderPrimitive.Root>) {
  return (
    <SliderPrimitive.Root
      data-slot="slider"
      className={cn(
        "relative flex w-full touch-none select-none items-center py-3",
        className
      )}
      {...props}
    >
      <SliderPrimitive.Track className="relative h-1 w-full grow rounded-full bg-[var(--color-stone)]">
        <SliderPrimitive.Range className="absolute h-full rounded-full bg-[var(--color-slate-dark)]" />
      </SliderPrimitive.Track>
      <SliderPrimitive.Thumb className="block size-5 rounded-full border border-[var(--color-slate-dark)] bg-[var(--color-ivory-light)] transition-transform duration-150 hover:scale-110 hover:bg-[var(--color-clay)] hover:border-[var(--color-clay)] focus-visible:outline-2 focus-visible:outline-[var(--color-slate-dark)] focus-visible:outline-offset-2 cursor-grab active:cursor-grabbing" />
    </SliderPrimitive.Root>
  );
}

export function Tabs({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      className={cn("flex flex-col gap-8", className)}
      {...props}
    />
  );
}

export function TabsList({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      className={cn(
        "inline-flex flex-wrap items-center gap-2 rounded-[16px] bg-[var(--color-oat-warm)] p-1.5",
        className
      )}
      {...props}
    />
  );
}

export function TabsTrigger({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        "min-h-11 rounded-[12px] px-5 py-2.5 type-small font-medium text-[var(--muted)] transition-colors duration-150 cursor-pointer hover:text-[var(--color-slate-dark)] data-[state=active]:bg-[var(--color-ivory-light)] data-[state=active]:text-[var(--color-slate-dark)]",
        className
      )}
      {...props}
    />
  );
}

export function TabsContent({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn("outline-none", className)}
      {...props}
    />
  );
}
