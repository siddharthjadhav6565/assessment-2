import { Routes, Route } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import BrowseBooks from "./pages/BrowseBooks.jsx";
import BookDetails from "./pages/BookDetails";
import AddBook from "./pages/AddBook";
import NotFound from "./pages/NotFound";

// Components
import Navbar from "./components/Navbar";

function App() {
  return (
    <div>
      {/* Navbar should NOT appear on 404 page */}
      <Routes>
        <Route
          path="*"
          element={<NotFound />}
        />

        <Route
          path="/"
          element={
            <>
              <Navbar />
              <Home />
            </>
          }
        />

        <Route
          path="/books"
          element={
            <>
              <Navbar />
              <BrowseBooks />
            </>
          }
        />

        <Route
          path="/books/:category"
          element={
            <>
              <Navbar />
              <BrowseBooks />
            </>
          }
        />

        <Route
          path="/book/:id"
          element={
            <>
              <Navbar />
              <BookDetails />
            </>
          }
        />

        <Route
          path="/add-book"
          element={
            <>
              <Navbar />
              <AddBook />
            </>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
