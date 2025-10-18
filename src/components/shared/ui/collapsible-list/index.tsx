'use client';

import { useState } from 'react';
import { cn } from '@/shared/lib/utils';
import { CollapsibleItem } from '@/types/collapse-list';
import { CollapsibleListItem } from './list-item';

interface CollapsibleListProps {
  items: CollapsibleItem[];
  className?: string;
  onItemClick?: (item: CollapsibleItem) => void;
}

export function CollapsibleList({
  items,
  className = '',
  onItemClick,
}: CollapsibleListProps) {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const toggleExpanded = (itemId: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(itemId)) {
      newExpanded.delete(itemId);
    } else {
      newExpanded.add(itemId);
    }
    setExpandedItems(newExpanded);
  };

  const handleItemClick = (item: CollapsibleItem) => {
    if (item.children && item.children.length > 0) {
      toggleExpanded(item.id);
    }
    onItemClick?.(item);
  };

  return (
    <div className={cn('space-y-1', className)}>
      {items.map((item) => (
        <CollapsibleListItem
          key={item.id}
          item={item}
          handleItemClick={() => handleItemClick(item)}
          hasChildren={!!item.children && item.children.length > 0}
          isExpanded={expandedItems.has(item.id)}
        />
      ))}
    </div>
  );
}
