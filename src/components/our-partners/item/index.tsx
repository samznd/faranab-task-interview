import React from 'react';
import { cn } from '@/shared/lib/utils';
import { OurPartnerItem } from '../hooks';

type NodeOurPartnerItem = {
  node: React.ReactNode;
  href?: string;
  title?: string;
  ariaLabel?: string;
};

type ImageOurPartnerItem = {
  src: string;
  alt?: string;
  href?: string;
  title?: string;
  srcSet?: string;
  sizes?: string;
  width?: number;
  height?: number;
};

interface OurPartnerItemProps {
  item: OurPartnerItem;
  scaleOnHover: boolean;
}

export const OurPartnerItemComponent: React.FC<OurPartnerItemProps> = ({ item, scaleOnHover }) => {
  const isNodeItem = 'node' in item;

  const content = isNodeItem ? (
    <span
      className={cn(
        'inline-flex items-center',
        'motion-reduce:transition-none',
        scaleOnHover &&
          'transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover/item:scale-120'
      )}
      aria-hidden={!!(item as NodeOurPartnerItem).href && !(item as NodeOurPartnerItem).ariaLabel}
    >
      {(item as NodeOurPartnerItem).node}
    </span>
  ) : (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={cn(
        'h-[var(--logoloop-logoHeight)] w-auto block object-contain',
        '[-webkit-user-drag:none] pointer-events-none',
        '[image-rendering:-webkit-optimize-contrast]',
        'motion-reduce:transition-none',
        scaleOnHover &&
          'transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover/item:scale-120'
      )}
      src={(item as ImageOurPartnerItem).src}
      srcSet={(item as ImageOurPartnerItem).srcSet}
      sizes={(item as ImageOurPartnerItem).sizes}
      width={(item as ImageOurPartnerItem).width}
      height={(item as ImageOurPartnerItem).height}
      alt={(item as ImageOurPartnerItem).alt ?? ''}
      title={(item as ImageOurPartnerItem).title}
      loading="lazy"
      decoding="async"
      draggable={false}
    />
  );

  const itemAriaLabel = isNodeItem
    ? ((item as NodeOurPartnerItem).ariaLabel ?? (item as NodeOurPartnerItem).title)
    : ((item as ImageOurPartnerItem).alt ?? (item as ImageOurPartnerItem).title);

  const href = isNodeItem ? (item as NodeOurPartnerItem).href : (item as ImageOurPartnerItem).href;

  const inner = href ? (
    <a
      className={cn(
        'inline-flex items-center no-underline rounded',
        'transition-opacity duration-200 ease-linear',
        'hover:opacity-80',
        'focus-visible:outline focus-visible:outline-current focus-visible:outline-offset-2'
      )}
      href={href}
      aria-label={itemAriaLabel || 'logo link'}
      target="_blank"
      rel="noreferrer noopener"
    >
      {content}
    </a>
  ) : (
    content
  );

  return (
    <li
      className={cn(
        'flex-none mr-[var(--logoloop-gap)] text-[length:var(--logoloop-logoHeight)] leading-[1]',
        scaleOnHover && 'overflow-visible group/item'
      )}
      role="listitem"
    >
      {inner}
    </li>
  );
};
