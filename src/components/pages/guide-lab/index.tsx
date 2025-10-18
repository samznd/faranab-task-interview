'use client';

import { Breadcrumb } from '@/components/shared/ui/breadcrumb';
import { CollapsibleList } from '@/components/shared/ui/collapsible-list';
import { cn } from '@/shared/lib/utils';
import { CollapsibleItem } from '@/types/collapse-list';
import { useState } from 'react';

// Sample data based on the design
const collapsibleItems: CollapsibleItem[] = [
  {
    id: 'start',
    title: 'Start',
    children: [],
  },
  {
    id: 'management',
    title: 'Management',
    children: [
      { id: 'documents', title: 'Documents' },
      { id: 'lab-rd', title: 'Lab and R&D', isActive: true },
      { id: 'cost-estimate', title: 'Cost Estimate' },
      { id: 'private-management', title: 'Private Management' },
    ],
  },
  {
    id: 'solutions-guideline',
    title: 'Solutions Guideline',
    children: [],
  },
  {
    id: 'dashboard',
    title: 'Dashboard',
    badge: 'New',
    badgeColor: 'orange',
    children: [],
  },
  {
    id: 'start-new-project',
    title: 'Start New Project',
    badge: 'New',
    badgeColor: 'orange',
    children: [],
  },
  {
    id: 'faqs',
    title: "FAQ's",
    children: [],
  },
];

const guides = [
  {
    id: 'general',
    title: 'General',
  },
  {
    id: 'fagoweb',
    title: 'Fago Web',
  },
  {
    id: 'nmbau',
    title: 'NMBAU',
  },
  {
    id: 'immobilien',
    title: 'Immobilien',
  },
  {
    id: 'Support',
    title: 'Support',
  },
];

const MainContent = () => (
  <div className='space-y-6'>
    {/* Main Title */}
    <div className='flex items-center space-x-2'>
      <h1 className='text-3xl font-bold text-gray-900'>Lab and R&D Guide</h1>
      <svg
        className='w-5 h-5 text-gray-400'
        fill='none'
        stroke='currentColor'
        viewBox='0 0 24 24'
      >
        <path
          strokeLinecap='round'
          strokeLinejoin='round'
          strokeWidth={2}
          d='M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1'
        />
      </svg>
    </div>

    {/* Overview Section */}
    <section>
      <h2 className='text-xl font-semibold text-gray-900 mb-3'>Overview</h2>
      <p className='text-gray-700 leading-relaxed'>
        Clarinet is a tool for building, testing, and deploying smart contracts
        on the Stacks blockchain. It provides developers with a comprehensive
        development environment including a local devnet, REPL, testing
        framework, and debugging tools to streamline the smart contract
        development process.
      </p>
    </section>

    {/* Key Features Section */}
    <section>
      <h2 className='text-xl font-semibold text-gray-900 mb-3'>Key features</h2>
      <ul className='space-y-2 text-gray-700'>
        <li className='flex items-start space-x-2'>
          <span className='w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0'></span>
          <span>
            Leveraging a powerful CLI for project management and interaction.
          </span>
        </li>
        <li className='flex items-start space-x-2'>
          <span className='w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0'></span>
          <span>
            Writing unit tests with the Clarinet BDK in a JS environment.
          </span>
        </li>
        <li className='flex items-start space-x-2'>
          <span className='w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0'></span>
          <span>
            Running a private blockchain environment with nodes, miners, and
            APIs for testing.
          </span>
        </li>
        <li className='flex items-start space-x-2'>
          <span className='w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0'></span>
          <span>
            Using a VSCode extension for linting, debugging, autocompletion, and
            documentation for smart contracts.
          </span>
        </li>
      </ul>
    </section>

    {/* Sample Image Placeholder */}
    <div className='bg-gray-100 rounded-lg p-8 text-center'>
      <div className='text-gray-500 mb-2'>📊</div>
      <p className='text-dark-gray'>
        Phota Reports - Cumulative Metric Progress
      </p>
    </div>

    {/* Guideline Section */}
    <section>
      <h2 className='text-xl font-semibold text-gray-900 mb-3'>Guideline</h2>
      <ul className='space-y-2 text-gray-700'>
        <li className='flex items-start space-x-2'>
          <span className='w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0'></span>
          <span>CLI for project management and interaction</span>
        </li>
        <li className='flex items-start space-x-2'>
          <span className='w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0'></span>
          <span>SDK for unit tests in JS environment</span>
        </li>
        <li className='flex items-start space-x-2'>
          <span className='w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0'></span>
          <span>Private blockchain environment for testing</span>
        </li>
        <li className='flex items-start space-x-2'>
          <span className='w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0'></span>
          <span>VSCode extension for development tools</span>
        </li>
      </ul>
    </section>

    {/* Code Snippet */}
    <div className='bg-gray-900 rounded-lg p-4 text-sm'>
      <div className='text-gray-400 mb-2'>contracts/my-nft.clar</div>
      <pre className='text-green-400'>
        {`(impl-trait 'SP3R...nft-trait')
(define-non-fungible-token my-nft uint)
;; ... implement required functions`}
      </pre>
    </div>

    {/* Bottom Navigation */}
    <div className='flex items-center justify-between pt-6 border-t border-gray-200'>
      <span className='text-dark-gray'>
        Want to learn more about management?
      </span>
      <button className='flex items-center space-x-2 bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors'>
        <span>Next step</span>
        <svg
          className='w-4 h-4'
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M9 5l7 7-7 7'
          />
        </svg>
      </button>
    </div>
  </div>
);

const RightContent = () => (
  <div className='space-y-4'>
    <nav className='space-y-2'>
      <a href='#overview' className='block'>
        Overview
      </a>
      <a
        href='#key-features'
        className='block text-dark-gray'
      >
        Key Features
      </a>
      <a href='#guideline' className='block text-dark-gray'>
        Guideline
      </a>
      <a href='#management' className='block text-dark-gray'>
        Management
      </a>
    </nav>
  </div>
);

interface GuideLabContentProps {
  className?: string;
}

export function GuideLabContent({ className = '' }: GuideLabContentProps) {
  const [activeGuide, setActiveGuide] = useState<string>('general');
  const handleCollapsibleItemClick = (item: CollapsibleItem) => {
    console.log('Clicked item:', item.title);
    // Handle navigation logic here
  };

  return (
    <div className={cn('min-h-screen bg-white', className)}>
      <div className='min-h-[55vh] flex items-center justify-center flex-col gap-4 px-4'>
        <Breadcrumb />
        <div className='bg-anti-flash p-4 rounded-[10px] text-sm'>
          Welcome to
        </div>
        <h1 className='text-3xl lg:text-6xl font-bold'>
          Guide Lab & Help Center
        </h1>
        <p className='text-base text-dark-gray'>
          We will help you with step by step guides and you can start it now
          good,
        </p>

        <div className='flex justify-between items-center gap-4'>
          {guides.map((guide) => (
            <div
              key={guide.id}
              className={cn(
                'px-6 h-9 flex flex-col justify-center items-center rounded-[10px] text-sm border transition-all duration-300 ease-out cursor-pointer',
                activeGuide === guide.id ? 'bg-secondary text-white border-transparent' : 'border-anti-flash'
              )}
              onClick={() => setActiveGuide(guide.id)}
            >
              {guide.title}
            </div>
          ))}
        </div>
      </div>
      <div className='grid lg:grid-cols-12 lg:gap-6 lg:min-h-screen max-w-7xl mx-auto'>
        {/* Left Column - Sidebar */}
        <div className='lg:col-span-3'>
          <CollapsibleList
            items={collapsibleItems}
            onItemClick={handleCollapsibleItemClick}
            className='mb-6'
          />
        </div>

        {/* Middle Column - Main Content */}
        <div className='lg:col-span-6 bg-white'>
          <MainContent />
        </div>

        {/* Right Column - Overview/Navigation */}
        <div className='lg:col-span-3 flex justify-end'>
          <div className='bg-white border-l px-6 h-fit'>
            <RightContent />
          </div>
        </div>
      </div>
    </div>
  );
}
