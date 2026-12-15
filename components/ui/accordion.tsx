"use client";

import { Plus } from "lucide-react";
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type AccordionItem = {
  title: string;
  content: ReactNode;
};

/**
 * WAI-ARIA accordion: buttons inside headings, aria-expanded / aria-controls,
 * Up/Down/Home/End move between headers. Closed panels stay in the DOM
 * (good for SEO) but are `inert`, so they can't be tabbed into.
 */
export function Accordion({
  items,
  headingLevel = 3,
  className,
}: {
  items: AccordionItem[];
  headingLevel?: 2 | 3 | 4;
  className?: string;
}) {
  const baseId = useId();
  const [openIndexes, setOpenIndexes] = useState<Set<number>>(() => new Set());
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const Heading = `h${headingLevel}` as const;

  function toggle(index: number) {
    setOpenIndexes((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = items.length - 1;
    const targets: Record<string, number> = {
      ArrowDown: index === last ? 0 : index + 1,
      ArrowUp: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    };
    const target = targets[event.key];
    if (target === undefined) return;
    event.preventDefault();
    triggers.current[target]?.focus();
  }

  return (
    <div className={cn("border-y border-border", className)}>
      {items.map((item, index) => {
        const isOpen = openIndexes.has(index);
        const triggerId = `${baseId}-trigger-${index}`;
        const panelId = `${baseId}-panel-${index}`;

        return (
          <div key={triggerId} className="border-b border-border last:border-b-0">
            <Heading className="font-sans text-h4 font-semibold">
              <button
                ref={(element) => {
                  triggers.current[index] = element;
                }}
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(index)}
                onKeyDown={(event) => onKeyDown(event, index)}
                className="flex w-full items-start justify-between gap-6 py-6 text-left transition-colors duration-150 hover:text-primary"
              >
                <span>{item.title}</span>
                <Plus
                  aria-hidden="true"
                  className={cn(
                    "mt-0.5 size-5 shrink-0 text-primary transition-transform duration-[250ms] ease-out-quint",
                    isOpen && "rotate-45",
                  )}
                />
              </button>
            </Heading>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              inert={!isOpen}
              className={cn(
                "grid transition-[grid-template-rows] duration-[250ms] ease-out-quint",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden">
                <div className="max-w-[68ch] pr-10 pb-6 text-muted">{item.content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
