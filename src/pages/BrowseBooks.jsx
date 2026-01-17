import { useParams } from "react-router-dom";
import { useState } from "react";
import { useSelector } from "react-redux";
import BookCard from "../components/BookCard";
import "../styles/browse.css";

function BrowseBooks() {
  const { category } = useParams();
  const [search, setSearch] = useState("");

  const books = useSelector((state) => state.books.list);

  const filteredByCategory = category
    ? books.filter(
        (book) => book.category.toLowerCase() === category.toLowerCase()
      )
    : books;

  const finalBooks = filteredByCategory.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase()) ||
    book.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="browse-container">
      <h1>{category ? `Books in ${category}` : "Browse All Books"}</h1>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by title or author..."
          className="search-input"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="books-grid">
        {finalBooks.length > 0 ? (
          finalBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))
        ) : (
          <p className="no-books">No books found.</p>
        )}
      </div>
    </div>
  );
}

export default BrowseBooks;
