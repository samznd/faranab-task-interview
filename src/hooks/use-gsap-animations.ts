'use client'
import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { IGsapAnimation } from '@/types/gsap';

interface IUseGsapAnimations {
  animations: IGsapAnimation[];
}

const UseGsapAnimations = ({ animations }: IUseGsapAnimations) => {
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
        const tl = gsap.timeline();

        animations.forEach(({ method, selector, from, to }) => {
            tl[method as string](selector, { ...from }, { ...to });
        });
    });

    return () => ctx.revert(); 
    // eslint-disable-next-line react-hooks/exhaustive-deps
}, []); 

  return null;
};

export default UseGsapAnimations;