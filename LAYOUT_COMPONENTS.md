# Three Column Layout with Collapsible List

This implementation provides a responsive 3-column grid layout with a collapsible navigation list in the left sidebar, based on the Figma design.

## Components

### 1. CollapsibleList Component
Located at: `src/components/shared/collapsible-list.tsx`

A reusable collapsible list component with the following features:
- Expandable/collapsible sections with chevron icons
- Active state highlighting
- Badge support (New, etc.)
- Nested item support
- Click handlers for navigation

#### Usage:
```tsx
import { CollapsibleList, CollapsibleItem } from '@/components/shared/collapsible-list';

const items: CollapsibleItem[] = [
  {
    id: 'management',
    title: 'Management',
    children: [
      { id: 'documents', title: 'Documents' },
      { id: 'lab-rd', title: 'Lab and R&D', isActive: true },
    ]
  }
];

<CollapsibleList 
  items={items} 
  onItemClick={(item) => console.log('Clicked:', item.title)} 
/>
```

### 2. ThreeColumnLayout Component
Located at: `src/components/layouts/three-column-layout.tsx`

A responsive 3-column layout component with:
- Desktop: 3-column grid (sidebar, main content, right panel)
- Mobile: Collapsible sidebar with overlay, stacked content
- Built-in mobile menu toggle
- Responsive breakpoints using Tailwind CSS

#### Usage:
```tsx
import { ThreeColumnLayout } from '@/components/layouts/three-column-layout';

<ThreeColumnLayout
  middleContent={<MainContent />}
  rightContent={<RightContent />}
  collapsibleItems={navigationItems}
  onCollapsibleItemClick={handleNavigation}
/>
```

## Demo Page

A complete demo is available at `/guide-lab` that showcases:
- The 3-column layout
- Collapsible navigation with sample data
- Responsive behavior
- Content sections matching the Figma design

## Responsive Behavior

### Desktop (lg and up)
- 3-column grid layout
- Left sidebar: 3 columns
- Main content: 6 columns  
- Right panel: 3 columns

### Mobile/Tablet (below lg)
- Collapsible sidebar with overlay
- Hamburger menu toggle
- Content stacks vertically
- Right panel appears below main content

## Styling

The components use Tailwind CSS classes and follow the existing design system:
- Colors: Gray scale with blue accents
- Typography: Sequel Sans font family
- Spacing: Consistent padding and margins
- Interactive states: Hover and active states

## Features Implemented

✅ Responsive 3-column grid layout
✅ Collapsible navigation list
✅ Mobile menu with overlay
✅ Active state highlighting
✅ Badge support for new items
✅ Nested navigation items
✅ Click handlers for navigation
✅ Clean, modern design matching Figma
✅ Fully responsive across all screen sizes
