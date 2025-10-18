export interface CollapsibleItem {
    id: string;
    title: string;
    children?: CollapsibleItem[];
    isActive?: boolean;
    badge?: string;
    badgeColor?: 'orange' | 'blue' | 'green' | 'red';
  }