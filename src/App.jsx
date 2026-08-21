import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

import booksData from "./data/books";
import BookCard from "./components/BookCard";
import Summary from "./components/Summary";

function App() {
  const [books, setBooks] = useState(booksData);


  const totalBorrowed = books.reduce(
    (total, book) => total + (book.total - book.remaining),
    0
  );
  const handleBorrow = (id) => {
    setBooks((currentBooks) =>
      currentBooks.map((book) => {
        if (book.id === id && book.remaining > 0) {
          return {
            ...book,
            remaining: book.remaining - 1
          };
        }

        return book;
      })
    );
  };

  const handleReset = () => {
    setBooks(
      booksData.map((book) => ({
        ...book
      }))
    );
  };

  return (
    <div className="container py-4">
      <div className="text-center mb-4">

        <h1 className="">
          ระบบยืมหนังสือห้องสมุด
        </h1>
      </div>
      <Summary
        totalBorrowed={totalBorrowed}
        onReset={handleReset}
      />
      <div className="row g-4">
        {books.map((book) => (
          <div
            className="col-12 col-md-4"
            key={book.id}
          >
            <BookCard
              book={book}
              onBorrow={handleBorrow}
            />
          </div>
        ))}
      </div>

    </div>
  );
}

export default App;