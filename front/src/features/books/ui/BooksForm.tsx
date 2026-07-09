import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { SchemaBooksCreate } from "../lib/validationBook";
import { useCreateBooks } from "../../../entities/books/hooks/useCreateBooks";
import type { BookType } from "../../../entities/books/types/BooksType";

function BooksForm() {
  const createBook = useCreateBooks();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BookType>({
    resolver: yupResolver(SchemaBooksCreate),
  });

  const onSubmit = (book: BookType) => {
    createBook.mutate(book);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <label htmlFor="title">title</label>
      <input type="text" id="title" {...register("title")} />
      {errors.title?.message}

      <label htmlFor="author">author</label>
      <input type="text" id="author" {...register("author")} />
      {errors.author?.message}

      <label htmlFor="price">price</label>
      <input type="text" id="price" {...register("price")} />
      {errors.price?.message}

      <label htmlFor="isbn">isbn</label>
      <input type="text" id="isbn" {...register("isbn")} />
      {errors.isbn?.message}

      <label htmlFor="stock">stock</label>
      <input type="text" id="stock" {...register("stock")} />
      {errors.stock?.message}

      <label htmlFor="image">image</label>
      <input type="text" id="image" {...register("image")} />
      {errors.image?.message}

      <label htmlFor="categoryId">categoryId</label>
      <input
        type="number"
        id="categoryId"
        {...register("categoryId", { valueAsNumber: true })}
      />
      {errors.categoryId?.message}

      <button type="submit" disabled={createBook.isPending}>
        {createBook.isPending ? "Creating..." : "Create"}
      </button>
    </form>
  );
}

export default BooksForm;
