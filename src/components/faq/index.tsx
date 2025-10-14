'use client';
import { useMemo, useState } from "react";
import { ArrowRight } from "@/components/icons";
import { faqItems } from "@/constants/faq";
import { FaqItemRow } from "./item";
import { Button } from "../shared/ui/button";

export function FaqSection() {
  const [activeId, setActiveId] = useState<string>(faqItems[1]?.id ?? faqItems[0]?.id ?? "");

  const itemsWithNumbers = useMemo(
    () =>
      faqItems.map((item, index) => ({
        item,
        number: (index + 1).toString().padStart(2, "0"),
      })),
    []
  );

  const handleToggle = (id: string) => () => {
    setActiveId((prev) => (prev === id ? "" : id));
  };

  return (
    <section className="bg-white py-24">
      <div className="w-full flex flex-col items-center gap-20 px-4 text-center">
        <div className="space-y-10">
          <span className="text-xs font-medium text-[#909090]">
            FAQ’s
          </span>
          <h1 className="text-4xl font-normal md:text-6xl md:max-w-xl">
            Frequently asked questions
          </h1>
          <p className="text-base !text-dark-gray">
            This refreshed content emphasizes speed, reliability, and global access.
          </p>
        </div>

        <div className="w-full space-y-2 text-left">
          {itemsWithNumbers.map(({ item, number }) => (
            <FaqItemRow
              key={item.id}
              item={item}
              number={number}
              isActive={activeId === item.id}
              onToggle={handleToggle(item.id)}
            />
          ))}
        </div>
        <Button classNameIcon="[&>path]:stroke-white">View all questions</Button>
      </div>
    </section>
  );
}
