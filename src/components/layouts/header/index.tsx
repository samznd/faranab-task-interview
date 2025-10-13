import { NavigationMenu } from './navigation';
import { Logo, Earth, Search, Hamburger } from '@/components/icons';

export const Header = () => {
  return (
    <header className='w-full h-24 z-50 px-7 flex justify-between items-center border-b border-light-gray dark:border-dark-gray'>
      <div className='flex items-center gap-4'>
        <Logo />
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
