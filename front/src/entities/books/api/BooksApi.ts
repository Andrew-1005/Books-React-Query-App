import { BaseApi } from "../../../shered/baseApi/baseApi";
import type { BooksType, BookType } from "../types/BooksType";

export class BooksApi {
  static async getAll() {
    const { data } = await BaseApi.get<BooksType[] | []>("/books");
    return data;
  }
  static async getOne(id: number) {
    const { data } = await BaseApi.get(`/books/${id}`);
    return data;
  }
  static async create(book: BookType) {
    const { data } = await BaseApi.post("/books", book);
    return data;
  }
  static async delete(id: number) {
    const res = await BaseApi.post(`/books/${id}`);
    return res.status === 201;
  }
  static async update(id: number, book: BookType) {
    const res = await BaseApi.post<BookType>(`/books/${id}`, book);
    return res.status === 201;
  }
}
