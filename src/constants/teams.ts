export interface TeamContent {
  id: string;
  name: string;
  image: string;
  position: string;
}

export const teamsData: TeamContent[] = [
  {
    id: 'team-1',
    name: 'John Doe',
    image: '/images/team-1.png',
    position: 'CEO',
  },
  {
    id: 'team-2',
    name: 'Jane Doe',
    image: '/images/team-2.png',
    position: 'Co-Founder',
  },
  {
    id: 'team-3',
    name: 'Maria Smith',
    image: '/images/team-3.png',
    position: 'Co-Founder',
  },
];

