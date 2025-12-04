import { queryOptions, useQuery } from "@tanstack/react-query";
import { config } from "@/config/envConfig";
import { QUERY_CONFIG } from "./queryConfig";

// Base query configuration interface
export interface IBaseQueryConfig<T> {
  queryKey: (string | number)[];
  endpoint: string;
  context?: string;
  requiresAuth?: boolean;
  enabled?: boolean;
  queryConfig?: (typeof QUERY_CONFIG)[keyof typeof QUERY_CONFIG];
}

// Helper function to handle API response
const handleApiResponse = async (response: Response, context?: string) => {
  const rawData = await response.json();
  
  if (!response.ok) {
    if (rawData.success === false && rawData.message) {
      throw new Error(rawData.message);
    } else {
      throw new Error(`Failed to fetch ${context || "data"}: ${response.statusText}`);
    }
  }

  return rawData;
};

// Generic base query hook factory for public data
export const useBaseQuery = <T>({
  queryKey,
  endpoint,
  context,
  requiresAuth = false,
  enabled = true,
  queryConfig = QUERY_CONFIG.STANDARD,
}: IBaseQueryConfig<T>) => {
  const options = queryOptions({
    queryKey,
    queryFn: async (): Promise<T | null> => {
      try {
        // Build URL
        const url = `${config.backend.baseUrl}/${endpoint}`;

        // Make API request
        const response = await fetch(url, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            ...(requiresAuth && {
              // Add auth header if needed in future
            }),
          },
        });

        // Handle response
        const rawData = await handleApiResponse(response, context);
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

