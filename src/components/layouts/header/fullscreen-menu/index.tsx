'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ArrowTopRight, Cross } from '@/components/icons';
import Image from 'next/image';
import { cn } from '@/shared/lib/utils';
import { LinksSection } from '@/components/shared/ui/links-section';

interface FullscreenMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const projects = [
  {
    id: 1,
    title: 'Fago Web',
  },
  {
    id: 2,
    title: 'NMBAU',
  },
  {
    id: 3,
    title: 'Immobilien',
  },
];

const menuItems = {
  fago: [
    { title: 'About Us', href: '/' as const },
    { title: 'Careers', href: '/' as const },
    { title: 'Contact', href: '/contact' as const },
    { title: 'FAQ', href: '/faq' as const },
  ],
  usefulLinks: [
    { title: 'Guide Lab', href: '/guide' as const },
    { title: 'Products', href: '/products' as const },
    { title: 'Services', href: '/' as const },
  ],
};

export const FullscreenMenu = ({ isOpen, onClose }: FullscreenMenuProps) => {
  const menuRef = useRef<HTMLDivElement>(null);
  const [selectedProject, setSelectedProject] = useState<number>(
    projects[0].id
  );

  const handleProjectClick = (project: number) => {
    setSelectedProject(project);
  };

  useEffect(() => {
    if (!menuRef.current) return;

    const ctx = gsap.context(() => {
      if (isOpen) {
        // Set initial states for opening animation
        gsap.set('.menu .left-text', {
          y: -100,
          rotationX: -15,
          opacity: 0,
        });
        gsap.set('.menu nav a', { x: -50, scale: 0.9, opacity: 0 });
        gsap.set('.menu .footer-content', { y: 60, opacity: 0 });

        // Create timeline for opening
        const openTl = gsap.timeline();

        // Left text animation with slide from top and rotation
        openTl.to(
          '.menu .left-text',
          {
            y: 0,
            rotationX: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'back.out(1.2)',
            stagger: 0.2,
          },
          '-=0.4'
        );

        // Navigation links animate in with slide and scale
        openTl.to(
          '.menu nav a',
          {
            x: 0,
            scale: 1,
            opacity: 1,
            duration: 0.6,
            ease: 'power3.out',
            stagger: 0.15,
          },
          '-=0.3'
        );

        // Footer content animates in with slide up
        openTl.to(
          '.menu .footer-content',
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power2.out',
          },
          '-=0.2'
        );
      }
    }, menuRef);

    return () => ctx.revert();
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      // Prevent body scroll and layout shifts
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.width = '100%';
      document.body.style.height = '100%';
      document.addEventListener('keydown', handleEscape);
    } else {
      // Restore body styles
      document.body.style.overflow = 'unset';
      document.body.style.position = 'unset';
      document.body.style.width = 'unset';
      document.body.style.height = 'unset';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      // Cleanup on unmount
      document.body.style.overflow = 'unset';
      document.body.style.position = 'unset';
      document.body.style.width = 'unset';
      document.body.style.height = 'unset';
    };
  }, [isOpen, onClose]);

  return (
    <>
      {/* Menu */}
      <div
        ref={menuRef}
        className={cn(
          'menu fixed inset-0 bg-white z-50 flex flex-col w-full h-full overflow-y-auto duration-500 ease-in-out',
          {
            'translate-x-0': isOpen,
            '-translate-x-full': !isOpen,
          }
        )}
      >
        {/* Header */}
        <div className='flex justify-between items-center px-4 sm:px-6 lg:px-11 py-6 sm:py-8'>
          {/* Logo */}
          <div className='flex items-center gap-2 sm:gap-3'>
            <div className='relative h-8 w-32 sm:h-10 sm:w-36 lg:h-12 lg:w-42'>
              <Image
                src='/images/logo.png'
                alt='Logo'
                fill
                className='object-contain'
              />
            </div>
          </div>

          {/* Close Button */}
          <button
            onClick={onClose}
            className='p-2 hover:bg-gray-100 rounded-full transition-all duration-300 ease-out cursor-pointer'
            aria-label='Close menu'
          >
            <Cross className='w-5 h-5 sm:w-6 sm:h-6 text-black' />
          </button>
        </div>

        {/* Main Content */}
        <div className='flex-1 flex items-center px-4 sm:px-6 lg:px-11'>
          <div className='w-full flex flex-col lg:flex-row gap-8 lg:gap-80'>
            {/* Left Section - Large Text */}
            <div className='left-text space-y-4 sm:space-y-6 lg:space-y-8'>
              {projects.map((project) => (
                <span
                  key={project.id}
                  className={cn(
                    'text-4xl sm:text-5xl font-medium leading-tight relative flex flex-col cursor-pointer',
                    selectedProject === project.id && '!text-secondary'
                  )}
                  onClick={() => handleProjectClick(project.id)}
                >
                  {project.title}
                  {selectedProject === project.id && (
                    <ArrowTopRight className='absolute top-1/2 -translate-y-1/2 -right-10' />
                  )}
                </span>
              ))}
            </div>

            {/* Right Section - Navigation Links */}
            <nav className=' flex flex-col lg:flex-row gap-10 lg:gap-52'>
              {/* Fago Links */}
              <LinksSection
                title='Fago'
                titleClassName='mt-2'
                links={menuItems.fago}
                onLinkClick={onClose}
              />

              {/* Useful Links */}
              <LinksSection
                title='Useful Links'
                links={menuItems.usefulLinks}
                onLinkClick={onClose}
              />
            </nav>
          </div>
        </div>

        {/* Footer */}
        <div className='footer-content px-4 sm:px-6 lg:px-11 py-6 sm:py-8'>
          <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4'>
            <span className='text-base'>© Copyright 2025. Fago Web.</span>
            <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4'>
              <span className='!font-roboto-regular text-sm'>
                hi@fagoweb.de
              </span>
              <span className='!font-roboto-regular text-sm'>
                jobs@fagoweb.de
              </span>
              <span className='!font-roboto-regular text-sm'>
                + (49) 436 5670 457
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
