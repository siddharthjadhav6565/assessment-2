import { Link } from "react-router-dom";
import { categories, popularBooks } from "../data/books";
import BookCard from "../components/BookCard";
import "../styles/home.css";

function Home() {
  return (
    <div className="home-container">
      
      <section className="welcome-section">
        <h1>Welcome to the Online Library</h1>
        <p>Browse books by category or explore popular selections.</p>
      </section>

      <section className="categories-section">
        <h2>Book Categories</h2>
        <div className="categories-list">
          {categories.map((cat, index) => (
            <Link key={index} to={`/books/${cat}`} className="category-card">
              {cat}
            </Link>
          ))}
        </div>
      </section>

      <section className="popular-section">
        <h2>Popular Books</h2>
        <div className="popular-list">
          {popularBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>

    </div>
  );
}

export default Home;
