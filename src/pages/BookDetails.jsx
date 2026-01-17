import { useParams, Link } from "react-router-dom";
import { allBooks } from "../data/books";
import "../styles/bookDetails.css";

function BookDetails() {
  const { id } = useParams();

  const book = allBooks.find((b) => b.id === Number(id));

  if (!book) {
    return (
      <div className="details-container">
        <h2>Book not found</h2>
        <Link to="/books" className="back-link">
          Back to Browse
        </Link>
      </div>
    );
  }

  return (
    <div className="details-container">
      <h1 className="book-title">{book.title}</h1>

      <p className="book-author">
        Author: {book.author}
      </p>

      <p className="book-category">
        Category: {book.category}
      </p>

      <p className="book-rating">
        Rating: ⭐ {book.rating}
      </p>

      <p className="book-description">
        {book.description}
      </p>

      <Link to="/books" className="back-link">
        Back to Browse
      </Link>
    </div>
  );
}

export default BookDetails;
