import BooksForm from "../../../features/books/ui/BooksForm";
import Loader from "../../../shered/loader/Loader";
import { useReadBooks } from "../hooks/useReadBooks";
import BookCard from "./BookCard";

function BooksList() {
  const { data: books = [], isLoading } = useReadBooks();

  if (isLoading) {
    return (
      <div>
        <Loader />
      </div>
    );
  }

  return (
    <div>
      <BooksForm />
      {books.map((book) => (
        <BookCard book={book} key={book.id} />
      ))}
    </div>
  );
}

export default BooksList;
