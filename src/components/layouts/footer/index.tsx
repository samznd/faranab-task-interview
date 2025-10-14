'use client';
import {
  ArrowRight,
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
} from '@/components/icons';
import Image from 'next/image';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className='relative bg-[#212025] text-white overflow-hidden'>
      <div className=' px-4 sm:px-6 lg:px-12 py-12 sm:py-16 lg:py-20'>
        {/* Main Content */}
        <div className='flex flex-col lg:flex-row lg:justify-between gap-12 lg:gap-16 mb-12 lg:mb-16'>
          {/* Left Section - Logo & CTA */}
          <div className='flex flex-col sm:flex-row gap-40'>
            {/* Logo */}
            <div className='flex-shrink-0'>
              <svg
                className='w-28 sm:w-32 lg:w-36'
                viewBox='0 0 140 33'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
              >
                <path
                  d='M7.69531 17.8789V17.8799C8.62944 17.1225 12.9198 13.5452 15.3105 11.5273L15.8916 11.0381L15.9727 10.9697L16.0547 11.0381L18.6787 13.208L23.3477 17.0547C23.9055 17.5162 24.418 17.9382 24.7939 18.2461C24.9819 18.4001 25.1361 18.5257 25.2441 18.6133C25.2844 18.646 25.3179 18.6738 25.3447 18.6953C25.3905 18.6609 25.4556 18.6101 25.5391 18.5449C25.7115 18.4102 25.9592 18.2139 26.2627 17.9717C26.8694 17.4874 27.7009 16.8186 28.6094 16.082L31.7979 13.4961L25.0635 7.97559C21.2925 4.88756 17.7031 1.9394 17.0771 1.42578C16.7683 1.17231 16.4819 0.940847 16.2705 0.772461C16.1647 0.688182 16.0778 0.619893 16.0166 0.573242C16.0072 0.566067 15.9983 0.559732 15.9902 0.553711C15.9606 0.576531 15.9218 0.606484 15.875 0.643555C15.757 0.736909 15.5891 0.872769 15.3828 1.04004C14.9703 1.37451 14.4064 1.83544 13.792 2.34277H13.793C12.5706 3.3644 8.97997 6.31192 5.82031 8.9043L0.201172 13.5146L3.39844 16.1064L6.63672 18.7324L7.69531 17.8789Z'
                  stroke='white'
                  strokeWidth='0.254545'
                />
                <path
                  d='M20.6374 17.6101L25.3412 21.443L28.6744 18.7087L32 15.9744V21.1988V26.4294L30.0001 28.12C28.8916 29.0477 27.3186 30.3599 26.4947 31.0435C25.6708 31.7271 24.9817 32.313 24.9667 32.3496C24.9517 32.3862 22.9294 30.775 20.4726 28.7731L16.0084 25.1355L11.5518 28.767L7.09509 32.3984L6.66066 32.0444C6.41348 31.8552 5.50717 31.0923 4.6383 30.3538C3.76944 29.6153 2.38376 28.4435 1.55983 27.7477L0.0543034 26.4782L0.0168529 21.2294C-0.00561765 18.3425 -0.00561765 15.9805 0.0168529 15.9805C0.0393235 15.9866 1.53736 17.2134 3.34999 18.7148L6.64568 21.443L11.2147 17.6955C13.7314 15.6387 15.8137 13.9176 15.8436 13.8687C15.8736 13.8199 15.9111 13.7833 15.9185 13.7833C15.9335 13.7833 18.0533 15.5044 20.6374 17.6101Z'
                  fill='white'
                />
                <line
                  x1='0.127273'
                  y1='13.4551'
                  x2='0.127272'
                  y2='22.5224'
                  stroke='white'
                  strokeWidth='0.254545'
                />
                <path
                  d='M31.8181 13.4551L31.8181 22.5224'
                  stroke='white'
                  strokeWidth='0.254545'
                />
                <path
                  d='M25.2727 18.5332L25.2727 27.6005'
                  stroke='white'
                  strokeWidth='0.254545'
                />
                <path
                  d='M6.72729 18.5332L6.72729 27.6005'
                  stroke='white'
                  strokeWidth='0.254545'
                />
                <text
                  fill='white'
                  xmlSpace='preserve'
                  style={{ whiteSpace: 'pre' }}
                  fontFamily='Inter'
                  fontSize='11.907'
                  letterSpacing='5.32093px'
                >
                  <tspan x='44.0395' y='20.4'>
                    FAGO WEB
                  </tspan>
                </text>
              </svg>
            </div>

            {/* CTA Section */}
            <div className='flex flex-col gap-8 sm:gap-10'>
              <div className='space-y-6 sm:space-y-8'>
                <h2 className='text-2xl sm:text-3xl lg:text-[32px] font-normal leading-[110%] max-w-xs !text-white'>
                  Contact with Us for your Next Project.
                </h2>
                <p className='text-sm !text-dark-gray leading-[140%] max-w-3xs'>
                  extensive experience managing complex, multi-phase
                  construction.
                </p>
              </div>

              <button className='inline-flex items-center gap-3 sm:gap-4 bg-white text-[#212025] px-4 py-2.5 sm:px-5 sm:py-3 rounded-lg w-fit hover:bg-gray-100 transition-colors'>
                <span className='text-xs sm:text-sm'>Get in touch</span>
                <ArrowRight className='w-4 h-4' />
              </button>
            </div>
          </div>

          {/* Right Section - Links */}
          <div className='flex flex-col sm:flex-row gap-12 sm:gap-16 lg:gap-20'>
            {/* Links Column 1 */}
            <div className='space-y-6'>
              <h3 className='text-xs text-dar uppercase tracking-wide'>
                Links
              </h3>
              <nav className='space-y-5'>
                <a
                  href='#about'
                  className='flex items-center justify-between gap-8 group hover:text-gray-300 transition-colors'
                >
                  <span className='text-base capitalize'>About us</span>
                  <ArrowRight className='w-4 h-4 group-hover:translate-x-1 transition-transform [&>path]:stroke-white' />
                </a>
                <a
                  href='#careers'
                  className='flex items-center justify-between gap-8 group hover:text-gray-300 transition-colors'
                >
                  <span className='text-base capitalize'>Careers</span>
                  <ArrowRight className='w-4 h-4 group-hover:translate-x-1 transition-transform [&>path]:stroke-white' />
                </a>
                <a
                  href='#contact'
                  className='flex items-center justify-between gap-8 group hover:text-gray-300 transition-colors'
                >
                  <span className='text-base capitalize'>Contact</span>
                  <ArrowRight className='w-4 h-4 group-hover:translate-x-1 transition-transform [&>path]:stroke-white' />
                </a>
                <a
                  href='#faq'
                  className='flex items-center justify-between gap-8 group hover:text-gray-300 transition-colors'
                >
                  <span className='text-base capitalize'>FAQ</span>
                  <ArrowRight className='w-4 h-4 group-hover:translate-x-1 transition-transform [&>path]:stroke-white' />
                </a>
              </nav>
            </div>

            {/* Links Column 2 */}
            <div className='space-y-6'>
              <h3 className='text-xs text-dar uppercase tracking-wide'>
                Links
              </h3>
              <nav className='space-y-5'>
                <a
                  href='#guide-lab'
                  className='flex items-center justify-between gap-8 group hover:text-gray-300 transition-colors'
                >
                  <span className='text-base capitalize'>Guide Lab</span>
                  <ArrowRight className='w-4 h-4 group-hover:translate-x-1 transition-transform [&>path]:stroke-white' />
                </a>
                <a
                  href='#products'
                  className='flex items-center justify-between gap-8 group hover:text-gray-300 transition-colors'
                >
                  <span className='text-base capitalize'>Products</span>
                  <ArrowRight className='w-4 h-4 group-hover:translate-x-1 transition-transform [&>path]:stroke-white' />
                </a>
                <a
                  href='#services'
                  className='flex items-center justify-between gap-8 group hover:text-gray-300 transition-colors'
                >
                  <span className='text-base capitalize'>Services</span>
                  <ArrowRight className='w-4 h-4 group-hover:translate-x-1 transition-transform [&>path]:stroke-white' />
                </a>
              </nav>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 pt-8'>
          <p className='text-sm sm:text-base !text-white'>© Copyright 2025. Fago Web.</p>

          <div className='flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 lg:gap-8 text-sm'>
            <a
              href='mailto:hi@fagoweb.de'
              className='hover:text-gray-300 transition-colors'
            >
              hi@fagoweb.de
            </a>
            <a
              href='mailto:jobs@fagoweb.de'
              className='hover:text-gray-300 transition-colors'
            >
              jobs@fagoweb.de
            </a>
            <a
              href='tel:+4943656704567'
              className='hover:text-gray-300 transition-colors'
            >
              + (49) 436 5670 457
            </a>
          </div>
        </div>
      </div>

      <div className='absolute bottom-5 left-8 sm:bottom-12 sm:left-8 flex flex-col-reverse sm:flex-row items-end sm:items-center gap-12 z-30'>
        <button
          onClick={scrollToTop}
          className='w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center rounded-full bg-primary transition-colors'
          aria-label='Scroll to top'
        >
          <ArrowRight className='w-5 h-5 [&>path]:stroke-white -rotate-90' />
        </button>

        <div className='flex items-center gap-6 sm:gap-8 px-3 py-2.5'>
          <a
            href='#'
            className='text-white hover:text-gray-300 transition-colors'
            aria-label='Facebook'
          >
            <Facebook className='w-4 h-4' />
          </a>
          <a
            href='#'
            className='text-white hover:text-gray-300 transition-colors'
            aria-label='Twitter'
          >
            <Twitter className='w-4 h-4' />
          </a>
          <a
            href='#'
            className='text-white hover:text-gray-300 transition-colors'
            aria-label='Instagram'
          >
            <Instagram className='w-4 h-4' />
          </a>
          <a
            href='#'
            className='text-white hover:text-gray-300 transition-colors'
            aria-label='LinkedIn'
          >
            <Linkedin className='w-4 h-4' />
          </a>
        </div>
      </div>
      <div className='flex justify-center items-center'>
        <Image
          className='w-[95%] z-10'
          alt='fagoweb-footer'
          src='/images/fagoweb.png'
          width={423}
          height={226}
          quality={100}
          priority
          sizes='(max-width: 768px) 95vw, (max-width: 1200px) 80vw, 60vw'
          style={{
            objectFit: 'contain',
            objectPosition: 'center bottom',
          }}
        />
      </div>
    </footer>
  );
}
