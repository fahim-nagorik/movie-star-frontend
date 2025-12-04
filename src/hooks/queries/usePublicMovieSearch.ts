import { useBaseQuery } from "./base/useBaseQuery";
import { QUERY_CONFIG } from "./base/queryConfig";
import { IMedia } from "@/types/media";

interface SearchParams {
  page?: number;
  limit?: number;
  searchTerm?: string;
  genre?: string[];
  streamingPlatform?: string[];
  priceType?: "buy" | "rent";
  minRating?: number;
  maxRating?: number;
  minYear?: number;
  maxYear?: number;
}

interface SearchResponse {
  data: IMedia[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPage: number;
  };
}

export const usePublicMovieSearchQuery = (params: SearchParams) => {
  const queryParams = new URLSearchParams();
  
  if (params.page) queryParams.append("page", params.page.toString());
  if (params.limit) queryParams.append("limit", params.limit.toString());
  if (params.searchTerm) queryParams.append("searchTerm", params.searchTerm);
  if (params.genre && params.genre.length > 0) {
    params.genre.forEach((g) => queryParams.append("genre", g));
  }
  if (params.streamingPlatform && params.streamingPlatform.length > 0) {
    params.streamingPlatform.forEach((p) => queryParams.append("streamingPlatform", p));
  }
  if (params.priceType) queryParams.append("priceType", params.priceType);
  if (params.minRating) queryParams.append("rating", params.minRating.toString());
  if (params.minYear) queryParams.append("releaseYear", params.minYear.toString());

  const endpoint = `media/search?${queryParams.toString()}`;

  // Create a serializable key for the query
  const queryKey = [
    "media",
    "search",
    params.page || 1,
    params.limit || 20,
    params.searchTerm || "",
    params.genre?.join(",") || "",
    params.streamingPlatform?.join(",") || "",
    params.priceType || "",
    params.minRating || "",
    params.minYear || "",
  ];

  return useBaseQuery<SearchResponse>({
    queryKey,
    endpoint,
    context: "movie search",
    requiresAuth: false,
    queryConfig: QUERY_CONFIG.STANDARD,
  });
};

