export type BooksType = {
  id: number;
  title: string;
  author: string;
  price: number;
  isbn: string;
  stock: number;
  image: string;
  createdAt: string;
  updatedAt: string;
  categoryId: number;
};

export type BookType = Omit<BooksType, "id" | "createdAt" | "updatedAt">;

export type oneBookTypeWithoutId = Omit<BooksType, "createdAt" | "updatedAt">;
