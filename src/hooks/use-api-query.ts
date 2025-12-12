import { useQuery, UseQueryOptions, UseQueryResult } from '@tanstack/react-query';

/**
 * Type for filter parameters
 * Supports string, number, boolean, and array values
 */
export type FilterParams = Record<
  string,
  string | number | boolean | string[] | number[] | null | undefined
>;

/**
 * Options for building query URL
 */
export interface ApiQueryOptions<TData = unknown, TError = Error> {
  /**
   * Base URL for the API endpoint
   */
  url: string;
  /**
   * Query key prefix (e.g., 'products', 'users')
   */
  queryKey: string | string[];
  /**
   * Filter parameters to be added as query string
   */
  filters?: FilterParams;
  /**
   * Additional query options for React Query
   */
  queryOptions?: Omit<
    UseQueryOptions<TData, TError>,
    'queryKey' | 'queryFn'
  >;
  /**
   * Custom fetch options (headers, method, etc.)
   */
  fetchOptions?: RequestInit;
  /**
   * Transform function to modify the response data
   */
  transform?: (data: unknown) => TData;
  /**
   * Enable/disable the query
   */
  enabled?: boolean;
}

/**
 * Builds a URL with query parameters from filters
 */
function buildUrlWithFilters(
  baseUrl: string,
  filters?: FilterParams
): string {
  if (!filters || Object.keys(filters).length === 0) {
    return baseUrl;
  }

  const url = new URL(baseUrl);
  
  Object.entries(filters).forEach(([key, value]) => {
    // Skip null, undefined, and empty string values
    if (value === null || value === undefined || value === '') {
      return;
    }

    // Handle arrays
    if (Array.isArray(value)) {
      value.forEach((item) => {
        if (item !== null && item !== undefined && item !== '') {
          url.searchParams.append(key, String(item));
        }
      });
    } else {
      // Handle primitive values
      url.searchParams.append(key, String(value));
    }
  });

  return url.toString();
}

/**
 * Generic hook for API data fetching with React Query
 * Supports dynamic filters and query parameters
 * 
 * @example
 * ```tsx
 * // Simple usage
 * const { data, isLoading, error } = useApiQuery({
 *   url: 'https://api.example.com/products',
 *   queryKey: 'products',
 * });
 * 
 * // With filters
 * const { data, isLoading } = useApiQuery({
 *   url: 'https://api.example.com/products',
 *   queryKey: 'products',
 *   filters: {
 *     category: 'electronics',
 *     minPrice: 100,
 *     maxPrice: 1000,
 *     inStock: true,
 *   },
 * });
 * 
 * // With custom options
 * const { data } = useApiQuery({
 *   url: 'https://api.example.com/products',
 *   queryKey: ['products', 'filtered'],
 *   filters: { category: 'electronics' },
 *   queryOptions: {
 *     staleTime: 5 * 60 * 1000, // 5 minutes
 *     refetchOnWindowFocus: true,
 *   },
 *   fetchOptions: {
 *     headers: {
 *       'Authorization': 'Bearer token',
 *     },
 *   },
 * });
 * ```
 */
export function useApiQuery<TData = unknown, TError = Error>({
  url,
  queryKey,
  filters,
  queryOptions,
  fetchOptions,
  transform,
  enabled = true,
}: ApiQueryOptions<TData, TError>): UseQueryResult<TData, TError> {
  // Build query key with filters for proper caching
  const fullQueryKey = Array.isArray(queryKey)
    ? [...queryKey, filters]
    : [queryKey, filters];

  // Build URL with filters
  const urlWithFilters = buildUrlWithFilters(url, filters);

  return useQuery<TData, TError>({
    queryKey: fullQueryKey,
    queryFn: async () => {
      const response = await fetch(urlWithFilters, {
        ...fetchOptions,
        headers: {
          'Content-Type': 'application/json',
          ...fetchOptions?.headers,
        },
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(
          `API request failed: ${response.status} ${response.statusText}. ${errorText}`
        );
      }

      const data = await response.json();

      // Apply transform if provided
      if (transform) {
        return transform(data) as TData;
      }

      return data as TData;
    },
    enabled,
    ...queryOptions,
  });
}

/**
 * Helper hook for GET requests with automatic error handling
 */
export function useGetQuery<TData = unknown, TError = Error>(
  url: string,
  queryKey: string | string[],
  options?: {
    filters?: FilterParams;
    queryOptions?: Omit<UseQueryOptions<TData, TError>, 'queryKey' | 'queryFn'>;
    fetchOptions?: RequestInit;
    transform?: (data: unknown) => TData;
    enabled?: boolean;
  }
): UseQueryResult<TData, TError> {
  return useApiQuery<TData, TError>({
    url,
    queryKey,
    filters: options?.filters,
    queryOptions: options?.queryOptions,
    fetchOptions: {
      method: 'GET',
      ...options?.fetchOptions,
    },
    transform: options?.transform,
    enabled: options?.enabled,
  });
}

