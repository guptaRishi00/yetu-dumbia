"use client";

import { useId, useState } from "react";
import { Plus } from "@/components/site/Icons";
import { ScrollTrigger } from "@/lib/motion";

export type AccordionItem = {
  id: string;
  title: React.ReactNode;
  content: React.ReactNode;
};

/**
 * Disclosure list with one panel open at a time. The panel's height eases open with the CSS
 * grid-rows trick (0fr to 1fr), the plus turns into an x, and closed panels are `inert` so
 * keyboard and screen readers skip them. Reduced motion: opens instantly. Scroll scenes
 * further down the page re-measure once a panel has settled.
 */
export function Accordion({
  items,
  defaultOpen = null,
  headingLevel: Heading = "h3",
}: {
  items: readonly AccordionItem[];
  defaultOpen?: number | null;
  headingLevel?: "h3" | "h4";
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const base = useId();

  return (
    <div className="border-t border-ink/12">
      {items.map((item, i) => {
        const isOpen = open === i;
        const buttonId = `${base}-b${i}`;
        const panelId = `${base}-p${i}`;
        return (
          <div key={item.id} className="border-b border-ink/12">
            <Heading>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-center justify-between gap-6 py-6 text-left md:py-7"
              >
                <span className="min-w-0 flex-1">{item.title}</span>
                <Plus
                  className={`shrink-0 text-2xl text-tide transition-transform duration-500 ease-[var(--ease-out-soft)] motion-reduce:transition-none ${isOpen ? "rotate-45" : ""}`}
                />
              </button>
            </Heading>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              inert={!isOpen}
              onTransitionEnd={(e) => {
                if (e.target === e.currentTarget && e.propertyName === "grid-template-rows") ScrollTrigger.refresh();
              }}
              className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out-soft)] motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <div
                  className={`pb-7 transition-opacity duration-500 motion-reduce:transition-none ${isOpen ? "opacity-100" : "opacity-0"}`}
                >
                  {item.content}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
