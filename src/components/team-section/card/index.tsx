'use client';

import Image from 'next/image';
import { TeamContent } from '@/constants/teams';

// Add CSS animation for underline
const underlineAnimation = `
  @keyframes underline {
    from {
      width: 0;
    }
    to {
      width: 75%;
    }
  }
`;

interface TeamCardProps {
  team: TeamContent;
}

export function TeamCard({ team }: TeamCardProps) {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: underlineAnimation }} />
      <div className='relative group cursor-pointer w-full transition-all duration-300'>
        {/* Service Card */}
        <div className='relative overflow-hidden rounded-xl'>
          <Image
            src={team.image}
            alt={team.name}
            width={300}
            height={480}
            className='w-full h-[480px] object-cover transition-transform duration-300 group-hover:scale-105'
          />
          <div className='absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-300' />
        </div>
        <div className='mt-4 max-w-4xl'>
          <span className='text-sm !text-dark-gray mb-2 leading-relaxed'>
            {team.position}
          </span>
          <h3 className='text-lg sequel-sans-roman-head'>{team.name}</h3>
        </div>
      </div>
    </>
  );
}
