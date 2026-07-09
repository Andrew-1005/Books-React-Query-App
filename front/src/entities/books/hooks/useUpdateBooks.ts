import { useMutation, useQueryClient } from "@tanstack/react-query";
import { BooksApi } from "../api/BooksApi";
import type { BookType } from "../types/BooksType";

type PropsBook = {
  id: number;
} & BookType;

export function useUpdateBooks() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, ...book }: PropsBook) => BooksApi.update(id, book),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["books"] });
    },
  });
}
