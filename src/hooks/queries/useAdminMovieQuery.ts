import { useAuthQuery } from "./base/useAuthQuery";
import { useBaseMutation } from "./base/useBaseMutation";
import { QUERY_CONFIG } from "./base/queryConfig";
import { useQueryClient } from "@tanstack/react-query";
import { FieldValues } from "react-hook-form";
import { IMedia } from "@/types/media";
import { IMeta } from "@/types/common";

// Interface for all movies response
export interface IAllMoviesResponse {
  data: IMedia[];
  meta: IMeta;
}

// Query for getting all movies (admin)
export const useGetAllMoviesQuery = (
  page: number = 1,
  limit: number = 10,
  searchTerm?: string
) => {
  return useAuthQuery<IAllMoviesResponse>({
    queryKey: ["admin", "movies", "all"],
    endpoint: "/api/admin/movies",
    context: "All Movies",
    queryConfig: QUERY_CONFIG.REALTIME,
    params: {
      page,
      limit,
      ...(searchTerm && { searchTerm }),
    },
  });
};

// Query for getting single movie by ID (admin)
export const useGetMovieByIdQuery = (id: string, enabled: boolean = true) => {
  return useAuthQuery<IMedia>({
    queryKey: ["admin", "movies", "single", id],
    endpoint: `/api/admin/movies/${id}`,
    context: "Single Movie",
    enabled: enabled && !!id && id !== "",
    queryConfig: QUERY_CONFIG.STANDARD,
  });
};

// Mutation for creating a movie
export const useCreateMovieMutation = () => {
  const queryClient = useQueryClient();

  return useBaseMutation<
    { success: boolean; data: IMedia; message: string },
    { data: FieldValues; file?: File }
  >({
    mutationFn: async ({ data, file }) => {
      const formData = new FormData();
      formData.append("data", JSON.stringify(data));
      if (file) {
        formData.append("file", file);
      }

      const res = await fetch("/api/admin/movies", {
        method: "POST",
        credentials: "include",
        body: formData,
      });

      const result = await res.json();
      if (!res.ok) {
        throw new Error(result.message || "Failed to create movie");
      }
      return result;
    },
    successMessage: "Movie created successfully",
    errorMessage: "Failed to create movie",
    invalidateQueries: [["admin", "movies", "all"]],
  });
};

// Mutation for updating a movie
export const useUpdateMovieMutation = () => {
  const queryClient = useQueryClient();

  return useBaseMutation<
    { success: boolean; data: IMedia; message: string },
    { id: string; data: FieldValues; file?: File }
  >({
    mutationFn: async ({ id, data, file }) => {
      const formData = new FormData();
      formData.append("data", JSON.stringify(data));
      if (file) {
        formData.append("file", file);
      }

      const res = await fetch(`/api/admin/movies/${id}`, {
        method: "PATCH",
        credentials: "include",
        body: formData,
      });

      const result = await res.json();
      if (!res.ok) {
        throw new Error(result.message || "Failed to update movie");
      }
      return result;
    },
    successMessage: "Movie updated successfully",
    errorMessage: "Failed to update movie",
    invalidateQueries: [
      ["admin", "movies", "all"],
      ["admin", "movies", "single"],
    ],
  });
};

// Mutation for deleting a movie
export const useDeleteMovieMutation = () => {
  const queryClient = useQueryClient();

  return useBaseMutation<
    { success: boolean; message: string },
    string
  >({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/admin/movies/${id}`, {
        method: "DELETE",
        credentials: "include",
      });

      const result = await res.json();
      if (!res.ok) {
        throw new Error(result.message || "Failed to delete movie");
      }
      return result;
    },
    successMessage: "Movie deleted successfully",
    errorMessage: "Failed to delete movie",
    invalidateQueries: [["admin", "movies", "all"]],
  });
};

