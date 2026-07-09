import { useMutation, useQueryClient } from "@tanstack/react-query";
import { BooksApi } from "../api/BooksApi";

export function useDeleteBooks() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: BooksApi.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["books"] });
    },
  });
}
