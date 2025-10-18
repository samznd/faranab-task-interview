'use client';

import { cn } from '@/shared/lib/utils';
import { Button } from '@/components/shared/ui/button';
import Image from 'next/image';
import { ServiceContent } from '@/constants/services';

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

interface ServiceCardProps {
  service: ServiceContent;
  isActive: boolean;
  onClick: () => void;
}

export function ServiceCard({ service, isActive, onClick }: ServiceCardProps) {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: underlineAnimation }} />
      <div
        className={cn(
          'relative group cursor-pointer w-full transition-all duration-300',
          isActive ? 'opacity-100' : 'opacity-40'
        )}
        onClick={onClick}
      >
        {/* Service Card */}
        <div className='relative overflow-hidden rounded-xl'>
          <Image
            src={service.image}
            alt={service.title}
            width={400}
            height={280}
            className='w-full h-[280px] object-cover transition-transform duration-300 group-hover:scale-105'
          />
          <div className='absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-300' />
        </div>

        {/* Service Title */}
        <div className='mt-4'>
          <h3
            className={cn(
              'text-4xl lg:text-5xl font-medium transition-all duration-300 w-fit relative pr-6',
              isActive ? 'text-primary' : 'text-dark-gray'
            )}
          >
            {service.title}
            {isActive && (
              <>
                <div className='absolute bottom-[-15px] left-0 h-1 rounded w-full bg-light-gray' />
                <div className='absolute bottom-[-15px] left-0 h-1 rounded bg-primary w-0 animate-[underline_0.7s_ease-in-out_forwards] z-10' />
              </>
            )}
          </h3>

          {isActive && (
            <div className='mt-12 max-w-4xl'>
              <h3 className='text-lg  text-primary mb-6 sequel-sans-roman-head'>
                {service.content.subtitle}
              </h3>
              <p className='text-sm !text-dark-gray mb-10 leading-relaxed pr-9'>
                {service.content.description}
              </p>
              <Button>
                <span className='text-white font-medium'>
                  {service.content.buttonText}
                </span>
              </Button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
