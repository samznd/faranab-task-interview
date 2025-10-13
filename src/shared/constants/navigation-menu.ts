export interface INavigationMenuItem {
    id: number;
    title: string;
    link: string;
    sub?: INavigationMenuItem[];
    isAuthenticated?: boolean;
}
export const navigationMenuItems: INavigationMenuItem[] = [
  {
    id: 1,
    title: 'Home',
    link: '/',
  },
  {
    id: 2,
    title: 'Properties',
    link: '/properties/',
    // sub: [
    //   {
    //     id: 21,
    //     title: 'Buy Properties',
    //     link: '/services/buyers',
    //   },
    //   {
    //     id: 22,
    //     title: 'Rent Properties',
    //     link: '/services/renters',
    //   },
    //   {
    //     id: 23,
    //     title: 'Sell Properties',
    //     link: '/services/owners',
    //   },
    // ],
  },
  {
    id: 3,
    title: 'Pricing',
    link: '/pricing/',
  },
  {
    id: 4,
    title: 'Services',
    link: '/services/',
    // sub: [
    //   {
    //     id: 51,
    //     title: 'For Landlords',
    //     link: '/services/landlords',
    //   },
    //   {
    //     id: 52,
    //     title: 'For Owners',
    //     link: '/services/owners/',
    //   },
    //   {
    //     id: 53,
    //     title: 'For Buyers',
    //     link: '/services/buyers/',
    //   },
    //   {
    //     id: 54,
    //     title: 'For Renters',
    //     link: '/services/renters/',
    //   },
    // ],
  },
  {
    id: 5,
    title: 'Price Estimate',
    link: '/property-price-estimate/',
    isAuthenticated: true,
  },
  {
    id: 6,  
    title: 'Contact',
    link: '/contact/',
  },
];