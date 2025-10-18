import { routing } from "@/i18n/routing";
export interface INavigationMenuItem {
    id: number;
    title: string;
    link: keyof typeof routing.pathnames;
    sub?: INavigationMenuItem[];
}
export const navigationMenuItems: INavigationMenuItem[] = [
  {
    id: 1,
    title: 'Home',
    link: '/',
  },
  {
    id: 2,
    title: 'Products',
    link: '/products',
  },
  {
    id: 3,
    title: 'Guide',
    link: '/guide-lab',
  },
  {
    id: 4,
    title: 'Contact',
    link: '/contact',
  },
  {
    id: 5,
    title: 'FAQ',
    link: '/faq',
  },
];