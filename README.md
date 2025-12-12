# Product Management Panel

A modern web application for managing products built with Next.js 14, React 18, TypeScript, React Query, Zustand, and Tailwind CSS.

## Features

- ✅ Product listing with search, multiple category filters, and sorting
- ✅ Responsive filter sidebar with smooth animations
- ✅ Add, edit, and delete products
- ✅ State persistence with localStorage
- ✅ URL-based filtering and sorting
- ✅ Mobile-first responsive design
- ✅ Server-side rendering with Next.js App Router

## Tech Stack

- **Next.js 14** - React framework with App Router
- **React 18** - UI library
- **TypeScript** - Type safety
- **React Query** - Server state management
- **Zustand** - Local state management with persistence
- **Tailwind CSS 4** - Utility-first CSS framework

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm or pnpm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000).

### Build

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
├── components/             # React components
│   ├── pages/             # Page content components
│   ├── products/          # Product-related components
│   └── shared/            # Reusable shared components
├── hooks/                 # Custom React hooks
├── store/                 # Zustand stores
├── providers/             # React providers
└── types/                 # TypeScript types
```

## Key Features

### Product Listing
- Real-time search with debouncing
- Multiple category selection with checkboxes
- Advanced sorting options
- Responsive filter sidebar (mobile slide-in, desktop always visible)
- URL query parameter synchronization

### Product Management
- Add new products with validation
- Edit existing products
- Delete products with confirmation
- Image preview and validation
- Toast notifications for user feedback

### State Management
- **React Query**: Server state and API data fetching
- **Zustand**: Local state with localStorage persistence
- URL-based filter state for shareable links

## Architecture

- **Server Components**: Default rendering for better performance
- **Client Components**: Interactive features and state management
- **Custom Hooks**: Business logic separation
- **Type Safety**: Full TypeScript coverage

## URL Query Parameters

Filters and sort options are synced with URL:
- `?search=query` - Search query
- `?categories=electronics,clothing` - Multiple categories
- `?sort=price-asc` - Sort option

## Development Notes

- Products fetched from [FakeStoreAPI](https://fakestoreapi.com/)
- Local products take precedence over API products
- State persists across page refreshes
- Pure Tailwind CSS components (no external UI libraries)

## License

This project is created for technical evaluation purposes.
