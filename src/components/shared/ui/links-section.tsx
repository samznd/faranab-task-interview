'use client';

import { ArrowRight } from '@/components/icons';
import { Link } from '@/i18n/navigation';

interface LinkItem {
  title: string;
  href: string | { pathname: string };
}

interface LinksSectionProps {
  title: string;
  links: LinkItem[];
  onLinkClick?: () => void;
  className?: string;
  titleClassName?: string;
}

export const LinksSection = ({ 
  title, 
  links, 
  onLinkClick,
  className = '',
  titleClassName = ''
}: LinksSectionProps) => {
  return (
    <div className={`space-y-4 sm:space-y-6 ${className}`}>
      <h3 className={`text-sm !text-dark-gray font-medium mb-5 ${titleClassName}`}>
        {title}
      </h3>
      <div className='space-y-3 sm:space-y-4'>
        {links.map((item) => (
          <Link
            key={item.title}
            href={item.href as "/" | "/contact" | "/faq" | "/guide" | "/products"}
            className='group flex justify-between items-center gap-8 text-base sm:text-lg hover:text-secondary transition-all duration-300 ease-out'
            onClick={onLinkClick}
          >
            <span>{item.title}</span>
            <ArrowRight className='w-4 h-4 group-hover:translate-x-2 transition-all duration-300 ease-out group-hover:[&>path]:stroke-secondary' />
          </Link>
        ))}
      </div>
    </div>
  );
};
