import { useBaseQuery } from "./base/useBaseQuery";
import { QUERY_CONFIG } from "./base/queryConfig";
import { IMedia } from "@/types/media";

// Query for home banner media
export const useHomeBannerQuery = () => {
  return useBaseQuery<IMedia[]>({
    queryKey: ["media", "home-banner"],
    endpoint: "media/home-banner",
    context: "home banner media",
    requiresAuth: false,
    queryConfig: QUERY_CONFIG.STATIC,
  });
};

// Query for trending media
export const useTrendingMediaQuery = () => {
  return useBaseQuery<IMedia[]>({
    queryKey: ["media", "trending"],
    endpoint: "media/trending",
    context: "trending media",
    requiresAuth: false,
    queryConfig: QUERY_CONFIG.STANDARD,
  });
};

// Query for highest rated media
export const useHighestRatedMediaQuery = () => {
  return useBaseQuery<IMedia[]>({
    queryKey: ["media", "highest-rated"],
    endpoint: "media/hightest-rated",
    context: "highest rated media",
    requiresAuth: false,
    queryConfig: QUERY_CONFIG.STANDARD,
  });
};

// Query for admin selected/recommended media
export const useRecommendedMediaQuery = () => {
  return useBaseQuery<IMedia[]>({
    queryKey: ["media", "recommended"],
    endpoint: "media/admin-selected",
    context: "recommended media",
    requiresAuth: false,
    queryConfig: QUERY_CONFIG.STANDARD,
  });
};

// Query for single movie by ID
export const useSingleMovieQuery = (id: string | undefined) => {
  return useBaseQuery<IMedia>({
    queryKey: ["media", "single", id],
    endpoint: id ? `media/single-public/${id}` : "",
    context: "movie details",
    requiresAuth: false,
    queryConfig: QUERY_CONFIG.STANDARD,
    enabled: !!id,
  });
};
