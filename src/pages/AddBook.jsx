import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addBook } from "../redux/booksSlice";
import { useNavigate } from "react-router-dom";
import "../styles/addbook.css";

function AddBook() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // For generating ID based on existing books
  const books = useSelector((state) => state.books.list);

  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "",
    rating: "",
    description: ""
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const err = {};
    if (!form.title.trim()) err.title = "Title is required";
    if (!form.author.trim()) err.author = "Author is required";
    if (!form.category.trim()) err.category = "Category is required";
    if (!form.rating.trim()) err.rating = "Rating is required";
    if (!form.description.trim()) err.description = "Description is required";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    const newBook = {
      id: books.length + 1,
      ...form,
      rating: Number(form.rating),
    };

    dispatch(addBook(newBook));

    // Redirect to Browse Books
    navigate("/books");
  };

  return (
    <div className="add-container">
      <h1>Add a New Book</h1>

      <form className="add-form" onSubmit={handleSubmit}>

        <div>
          <input
            type="text"
            placeholder="Book Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          {errors.title && <p className="error-text">{errors.title}</p>}
        </div>

        <div>
          <input
            type="text"
            placeholder="Author"
            value={form.author}
            onChange={(e) => setForm({ ...form, author: e.target.value })}
          />
          {errors.author && <p className="error-text">{errors.author}</p>}
        </div>

        <div>
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            <option value="">Select Category</option>
            <option value="Fiction">Fiction</option>
            <option value="Non-Fiction">Non-Fiction</option>
            <option value="Sci-Fi">Sci-Fi</option>
            <option value="Fantasy">Fantasy</option>
            <option value="Mystery">Mystery</option>
            <option value="Romance">Romance</option>
          </select>
          {errors.category && <p className="error-text">{errors.category}</p>}
        </div>

        <div>
          <input
            type="number"
            placeholder="Rating (0–5)"
            value={form.rating}
            onChange={(e) => setForm({ ...form, rating: e.target.value })}
            min={0}
            max={5}
          />
          {errors.rating && <p className="error-text">{errors.rating}</p>}
        </div>

        <div>
          <textarea
            placeholder="Description"
            rows="4"
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
          />
          {errors.description && (
            <p className="error-text">{errors.description}</p>
          )}
        </div>

        <button className="add-btn" type="submit">
          Add Book
        </button>

      </form>
    </div>
  );
}

export default AddBook;
