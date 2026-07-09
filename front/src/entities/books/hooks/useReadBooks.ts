import { useQuery } from "@tanstack/react-query";
import { BooksApi } from "../api/BooksApi";

export function useReadBooks() {
  return useQuery({
    queryKey: ["books"],
    queryFn: BooksApi.getAll,
  });
}
