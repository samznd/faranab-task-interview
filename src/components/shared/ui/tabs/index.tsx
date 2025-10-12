'use client';
import  { useState, ReactNode } from 'react';
import clsx from 'clsx';

type Tab = {
  label: string;
  content: ReactNode;
};

type TabsProps = {
  tabs: Tab[];
  defaultActive?: number;
};

const Tabs = ({ tabs, defaultActive = 0 }: TabsProps) => {
  const [activeIndex, setActiveIndex] = useState(defaultActive);

  return (
    <div className='w-full'>
      <div className="flex border-b border-light-gray dark:border-dark-gray overflow-y-hidden overflow-x-auto">
        {tabs.map((tab, idx) => (
          <button
            key={tab.label}
            onClick={() => setActiveIndex(idx)}
            className={clsx(
              "px-4 py-2 font-medium text-nowrap -mb-px border-b-2 transition-colors duration-200 focus:outline-none cursor-pointer",
              activeIndex === idx
                ? "border-primary dark:border-white"
                : "border-transparent  hover:border-light-gray dark:hover:border-dark-gray"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="py-4">{tabs[activeIndex]?.content}</div>
    </div>
  );
};

export default Tabs;
