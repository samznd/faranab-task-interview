export interface ServiceContent {
  id: string;
  title: string;
  description: string;
  image: string;
  content: {
    subtitle: string;
    description: string;
    buttonText: string;
  };
}

export const servicesData: ServiceContent[] = [
  {
    id: 'design',
    title: 'Design',
    description: 'Innovative design solutions that bring your vision to life',
    image: '/images/design.png',
    content: {
      subtitle: 'Introduction Services Impact',
      description: 'This refreshed content emphasizes speed, reliability, and global access for buyers — perfect for showcasing your platform&apos;s strengths in fast property acquisition.',
      buttonText: 'Learn more'
    }
  },
  {
    id: 'construction',
    title: 'Construction',
    description: 'Professional construction services with quality craftsmanship',
    image: '/images/construction.png',
    content: {
      subtitle: 'Introduction Services Impact',
      description: 'This refreshed content emphasizes speed, reliability, and global access for buyers — perfect for showcasing your platform&apos;s strengths in fast property acquisition.',
      buttonText: 'Learn more'
    }
  },
  {
    id: 'architects',
    title: 'Architects',
    description: 'Expert architectural design and planning services',
    image: '/images/architect.png',
    content: {
      subtitle: 'Introduction Services Impact',
      description: 'This refreshed content emphasizes speed, reliability, and global access for buyers — perfect for showcasing your platform&apos;s strengths in fast property acquisition.',
      buttonText: 'Learn more'
    }
  }, 
  {
    id: 'consultants',
    title: 'Consultants',
    description: 'Expert consulting services for your projects',
    image: '/images/Believes.png',
    content: {
      subtitle: 'Introduction Services Impact',
      description: 'This refreshed content emphasizes speed, reliability, and global access for buyers — perfect for showcasing your platform&apos;s strengths in fast property acquisition.',
      buttonText: 'Learn more'
    }
  },

];
