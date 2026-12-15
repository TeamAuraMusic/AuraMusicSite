"use client";

import { useEffect, useState, useRef } from "react";
import { Plus } from "lucide-react";

interface FaqItem {
  q: string;
  a: string;
}

export default function FaqAccordion({ faqs }: { faqs: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="border-y border-line">
      {faqs.map((faq, i) => (
        <FaqItem
          key={faq.q}
          faq={faq}
          index={i}
          isOpen={openIndex === i}
          onToggle={() => setOpenIndex(openIndex === i ? null : i)}
        />
      ))}
    </div>
  );
}

function FaqItem({
  faq,
  index,
  isOpen,
  onToggle,
}: {
  faq: FaqItem;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | undefined>(undefined);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    setHeight(isOpen ? el.scrollHeight : 0);
  }, [isOpen]);

  const answerId = `faq-answer-${index}`;

  return (
    <div className="border-b border-line last:border-b-0">
      <h3 className="m-0">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={answerId}
          className="group flex w-full items-center gap-4 py-5 text-left sm:gap-5 sm:py-6"
        >
          <span className="font-mono text-[11px] tracking-wider text-ember">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="flex-1 text-base font-medium tracking-tight sm:text-lg">
            {faq.q}
          </span>
          <span
            className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
              isOpen
                ? "border-transparent bg-aura text-white"
                : "border-line text-muted group-hover:border-line-strong group-hover:text-foreground"
            }`}
          >
            <Plus
              className={`h-4 w-4 transition-transform duration-300 ${
                isOpen ? "rotate-45" : ""
              }`}
              aria-hidden="true"
            />
          </span>
        </button>
      </h3>
      <div
        id={answerId}
        ref={contentRef}
        style={{ height }}
        className="overflow-hidden transition-[height] duration-300 ease-out motion-reduce:transition-none"
      >
        <p className="max-w-xl pb-6 pl-9 pr-10 text-sm leading-relaxed text-muted sm:pl-12 sm:text-base">
          {faq.a}
        </p>
      </div>
    </div>
  );
}
