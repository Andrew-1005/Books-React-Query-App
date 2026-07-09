import { useQuery } from "@tanstack/react-query";
import { BooksApi } from "../api/BooksApi";

export function useReadBook(id: number) {
  return useQuery({
    queryKey: ["books", id],
    queryFn: () => BooksApi.getOne(id),
    enabled: Number.isFinite(id),
  });
}
