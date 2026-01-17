import { useParams } from "react-router-dom";
import { useState } from "react";
import { allBooks } from "../data/books";
import BookCard from "../components/BookCard";
import "../styles/browse.css";

function BrowseBooks() {
  const { category } = useParams();
  const [search, setSearch] = useState("");

  // Category filtering
  const filteredByCategory = category
    ? allBooks.filter(
        (book) => book.category.toLowerCase() === category.toLowerCase()
      )
    : allBooks;

  // Search filter
  const finalBooks = filteredByCategory.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase()) ||
    book.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="browse-container">

      <h1>
        {category ? `Books in ${category}` : "Browse All Books"}
      </h1>

      {/* Search Bar */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by title or author..."
          className="search-input"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Books Grid */}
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
