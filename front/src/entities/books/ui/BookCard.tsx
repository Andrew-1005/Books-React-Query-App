import { useDeleteBooks } from "../hooks/useDeleteBooks";
import type { oneBookTypeWithoutId } from "../types/BooksType";

function BookCard({ book }: { book: oneBookTypeWithoutId }) {
  const deleteBook = useDeleteBooks();

  return (
    <div className="card">
      <h2>{book.title}</h2>
      <p>{book.author}</p>
      <p>{book.price}</p>
      <p>{book.isbn}</p>
      <p>{book.stock}</p>
      <hr />

      <button type="button" onClick={() => deleteBook.mutate(book.id)}>
        delete
      </button>
      <button type="button">update</button>
    </div>
  );
}

export default BookCard;
