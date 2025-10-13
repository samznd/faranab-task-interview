import { Header } from '@/components/layouts/header';
import { Intro } from '@/components/intro';

export default function HomePage() {
  return (
    <div className='px-11 py-6 space-y-11'>
      <Header />
      <Intro />
    </div>
  );
}
