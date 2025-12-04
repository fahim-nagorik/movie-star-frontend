import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

// Base mutation configuration interface
export interface IBaseMutationConfig<TData, TVariables> {
  mutationFn: (variables: TVariables) => Promise<TData>;
  onSuccess?: (data: TData, variables: TVariables) => void;
  onError?: (error: Error, variables: TVariables) => void;
  successMessage?: string;
  errorMessage?: string;
  invalidateQueries?: (string | number)[][];
}

// Generic base mutation hook factory
export const useBaseMutation = <TData, TVariables>({
  mutationFn,
  onSuccess,
  onError,
  successMessage,
  errorMessage,
  invalidateQueries = [],
}: IBaseMutationConfig<TData, TVariables>) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn,
    onSuccess: (data, variables) => {
      // Invalidate related queries
      invalidateQueries.forEach((queryKey) => {
        queryClient.invalidateQueries({ queryKey });
      });

      // Show success message
      if (successMessage) {
        toast.success(successMessage);
      }

      // Call custom onSuccess if provided
      if (onSuccess) {
        onSuccess(data, variables);
      }
    },
    onError: (error: Error, variables) => {
      // Show error message
      const message = errorMessage || error.message || "An error occurred";
      toast.error(message);

      // Call custom onError if provided
      if (onError) {
        onError(error, variables);
      }
    },
  });
};

