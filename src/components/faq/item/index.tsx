'use client';
import { useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/shared/lib/utils";
import type { FaqItem } from "@/constants/faq";
import { Minus, Plus } from "@/components/icons";

interface Props {
  item: FaqItem;
  number: string;
  isActive: boolean;
  onToggle: () => void;
}

export function FaqItemRow({ item, number, isActive, onToggle }: Props) {
  const contentId = `${item.id}-content`;
  const triggerId = `${item.id}-trigger`;
  const contentRef = useRef<HTMLParagraphElement>(null);
  const [contentHeight, setContentHeight] = useState(0);

  useLayoutEffect(() => {
    const node = contentRef.current;

    if (!node) {
      return;
    }

    if (isActive) {
      const updateHeight = () => setContentHeight(node.scrollHeight);
      updateHeight();

      if (typeof ResizeObserver !== "undefined") {
        const observer = new ResizeObserver(updateHeight);
        observer.observe(node);
        return () => observer.disconnect();
      }

      return;
    }

    setContentHeight(0);
  }, [isActive]);

  return (
    <div
      className={cn(
        "border-b border-[#DEDEDE] transition-opacity",
        isActive ? "opacity-100" : "opacity-70"
      )}
    >
      <div className="flex gap-6 py-6">
        <span className="w-10 text-sm font-medium leading-[44px] text-[#212025]">
          {number}
        </span>
        <div className="flex-1">
          <button
            id={triggerId}
            type="button"
            onClick={onToggle}
            aria-expanded={isActive}
            aria-controls={contentId}
            className="flex w-full items-start justify-between gap-4 text-left"
          >
            <span
              className={cn(
                "text-2xl font-normal leading-[0.85] transition-colors",
                isActive ? "text-[#212025]" : "text-[#909090]"
              )}
            >
              {item.question}
            </span>
            <span className="mt-1 flex h-8 w-8 items-center justify-center">
              {isActive ? (
                <Minus className="h-6 w-6 text-[#212025]" />
              ) : (
                <Plus className="h-6 w-6 text-[#909090]" />
              )}
            </span>
          </button>
          <div
            id={contentId}
            aria-labelledby={triggerId}
            aria-hidden={!isActive}
            className={cn(
              "overflow-hidden transition-all duration-300 ease-in-out",
              isActive ? "mt-6 opacity-100" : "mt-0 opacity-0"
            )}
            style={{ maxHeight: isActive ? `${contentHeight}px` : "0px" }}
          >
            <p
              ref={contentRef}
              className="max-w-3xl text-base leading-relaxed text-[#212025]"
            >
              {item.answer}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
