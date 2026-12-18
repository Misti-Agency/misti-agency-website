"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface FaqItem {
  question: string;
  answer: string;
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#D9D9D9] rounded-[12px] border border-[#D9D9D9] bg-white">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#F5F7FA] cursor-pointer"
            >
              <span className="font-heading text-base font-semibold text-[#111111]">
                {item.question}
              </span>
              <ChevronDown
                className={cn(
                  "h-5 w-5 shrink-0 text-[#4B5563] transition-transform duration-200",
                  isOpen && "rotate-180 text-[#009DFF]"
                )}
              />
            </button>
            {isOpen && (
              <div className="px-6 pb-5 text-sm leading-7 text-[#4B5563]">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
