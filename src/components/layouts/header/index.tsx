import { NavigationMenu } from './navigation';
import { Earth, Search, Hamburger } from '@/components/icons';
import Image from 'next/image';

export const Header = () => {
  return (
    <header className='px-11  w-full flex justify-between items-center'>
      <div className='flex items-center gap-11'>
        <div className='relative h-12 w-42'>
          <Image src='/images/logo.png' alt='Logo' fill className='object-contain' />
        </div>
        <NavigationMenu />
      </div>
      <div className='flex items-center gap-4'>
        <Earth />
        <Search />
        <Hamburger />
      </div>
    </header>
  );
};
