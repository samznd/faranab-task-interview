
export const breadcrumbNameMap = {
  '/': 'Home',
  '/guide-lab': 'Guide Lab',
  // Handle locale prefixes
  '/en': 'Home',
  '/en/guide-lab': 'Guide Lab',
  '/de': 'Home',
  '/de/guide-lab': 'Guide Lab',
  '/fa': 'Home',
  '/fa/guide-lab': 'Guide Lab',
};

// Helper function to get breadcrumb name for a path
export const getBreadcrumbName = (path: string): string => {
  // Direct match first
  if (breadcrumbNameMap[path as keyof typeof breadcrumbNameMap]) {
    return breadcrumbNameMap[path as keyof typeof breadcrumbNameMap];
  }
  
  // Handle dynamic locale matching
  const pathParts = path.split('/').filter(Boolean);
  if (pathParts.length >= 2) {
    const locale = pathParts[0];
    const route = '/' + pathParts.slice(1).join('/');
    
    // Check if we have a mapping for this route
    if (breadcrumbNameMap[route as keyof typeof breadcrumbNameMap]) {
      return breadcrumbNameMap[route as keyof typeof breadcrumbNameMap];
    }
  }
  
  // Fallback to the last part of the path
  return pathParts[pathParts.length - 1] || 'Home';
};

export const matchPath = (pattern: string, path: string) => {
  const patternParts = pattern.split('/').filter(Boolean);
  const pathParts = path
    .split('/')
    .filter(Boolean)

  if (patternParts.length !== pathParts.length) return false;

  return patternParts.every((part, i) => {
    if (part.startsWith(':')) return true;
    return part === pathParts[i];
  });
};
