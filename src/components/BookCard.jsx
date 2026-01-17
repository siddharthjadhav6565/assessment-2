import { Link } from "react-router-dom";
import "../styles/home.css";

function BookCard({ book }) {
  return (
    <div className="book-card">
      <h3>{book.title}</h3>
      <p className="author">{book.author}</p>
      <p className="category">{book.category}</p>
      <Link to={`/book/${book.id}`} className="details-link">
        View Details
      </Link>
    </div>
  );
}

export default BookCard;
