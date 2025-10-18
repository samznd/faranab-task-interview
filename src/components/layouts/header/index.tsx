'use client';

import { useState } from 'react';
import { NavigationMenu } from './navigation';
import { Earth, Search, Hamburger } from '@/components/icons';
import { FullscreenMenu } from './fullscreen-menu';
import Image from 'next/image';

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      <header className='px-4 sm:px-6 lg:px-11 w-full flex justify-between items-center'>
        <div className='flex items-center gap-4 sm:gap-6 lg:gap-11'>
          <div className='relative h-8 w-32 sm:h-10 sm:w-36 lg:h-12 lg:w-42'>
            <Image src='/images/logo.png' alt='Logo' fill className='object-contain' />
          </div>
          <NavigationMenu />
        </div>
        <div className='flex items-center gap-2 sm:gap-4'>
          <div className='hidden sm:block'>
            <Earth />
          </div>
          <div className='hidden sm:block'>
            <Search />
          </div>
          <button
            onClick={toggleMenu}
            className='p-2 hover:bg-gray-100 rounded-full transition-all duration-300 ease-out hover:scale-105'
            aria-label="Open menu"
            style={{ willChange: 'transform, background-color' }}
          >
            <Hamburger />
          </button>
        </div>
      </header>
      
      <FullscreenMenu isOpen={isMenuOpen} onClose={closeMenu} />
    </>
  );
};
