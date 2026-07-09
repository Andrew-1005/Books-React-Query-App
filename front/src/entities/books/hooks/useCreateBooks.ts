import { useMutation, useQueryClient } from "@tanstack/react-query";
import { BooksApi } from "../api/BooksApi";

export function useCreateBooks() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: BooksApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["books"] });
    },
  });
}
