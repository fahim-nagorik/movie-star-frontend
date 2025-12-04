import { queryOptions, useQuery } from "@tanstack/react-query";
import { QUERY_CONFIG } from "./queryConfig";

// Base query configuration interface for authenticated requests
export interface IAuthQueryConfig<T> {
  queryKey: (string | number)[];
  endpoint: string;
  context?: string;
  enabled?: boolean;
  queryConfig?: (typeof QUERY_CONFIG)[keyof typeof QUERY_CONFIG];
  params?: Record<string, string | number | undefined>;
}

// Helper function to handle API response
const handleApiResponse = async (response: Response, context?: string) => {
  const rawData = await response.json();

  if (!response.ok) {
    if (rawData.success === false && rawData.message) {
      throw new Error(rawData.message);
    } else {
      throw new Error(
        `Failed to fetch ${context || "data"}: ${response.statusText}`
      );
    }
  }

  return rawData;
};

// Generic authenticated query hook factory
// Uses API routes which handle cookie reading server-side
export const useAuthQuery = <T>({
  queryKey,
  endpoint,
  context,
  enabled = true,
  queryConfig = QUERY_CONFIG.STANDARD,
  params,
}: IAuthQueryConfig<T>) => {
  const options = queryOptions({
    queryKey: params ? [...queryKey, params] : queryKey,
    queryFn: async (): Promise<T | null> => {
      try {
        // Build URL with params
        const url = new URL(endpoint, window.location.origin);
        if (params) {
          Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined) {
              url.searchParams.append(key, String(value));
            }
          });
        }

        // Make API request to our API route (which handles auth server-side)
        const response = await fetch(url.toString(), {
          method: "GET",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
        });

        // Handle response
        const rawData = await handleApiResponse(response, context);
        // Backend returns { success: true, data: {...}, message: "..." }
        // For getAll, data contains { data: [...], meta: {...} }
        // Return the data property which contains the actual response
        return rawData.data || rawData;
      } catch (error) {
        console.error(`Error fetching ${context || "data"}:`, error);
        throw error;
      }
    },
    ...queryConfig,
    enabled,
  });

  return useQuery(options);
};
