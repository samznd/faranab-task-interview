'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { navigationMenuItems } from '@/shared/constants/navigation-menu';
import { Dropdown } from './dropdown';

export const NavigationMenu = () => {
  const t = useTranslations('Header.Navigation');
  const [activeDropdown, setActiveDropdown] = useState<number | null>(null);
  const handleDropdownToggle = (itemId: number) => {
    setActiveDropdown(activeDropdown === itemId ? null : itemId);
  };

  const handleDropdownEnter = (itemId: number) => {
    setActiveDropdown(itemId);
  };

  const handleDropdownLeave = () => {
    setActiveDropdown(null);
  };

  return (
    <div className='hidden lg:flex order-2 lg:order-1 justify-between items-center gap-2.5'>
      {navigationMenuItems.map((item) => { 
        return (
        <Dropdown 
          key={item.id} 
          item={item} 
          t={t}
          isActive={activeDropdown === item.id}
          onToggle={handleDropdownToggle}
          onEnter={handleDropdownEnter}
          onLeave={handleDropdownLeave}
        />
      )})}
    </div>
  );
};
