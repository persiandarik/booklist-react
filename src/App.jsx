import { useEffect, useState } from "react";
import BookForm from "./components/BookForm";
import BookList from "./components/BookList";
import Alert from "./components/Alert";
import { getBooksFromStorage, saveBooksToStorage } from "./utils/storage";
import "./App.css";

export default function App() {
  const [books, setBooks] = useState(getBooksFromStorage);
  const [alert, setAlert] = useState(null);

  useEffect(() => {
    saveBooksToStorage(books);
  }, [books]);

  const showAlert = (message, type) => {
    setAlert({ message, type });
    setTimeout(() => setAlert(null), 3000);
  };

  const addBook = (book) => {
    setBooks((prev) => [...prev, book]);
    showAlert("Book Added!", "success");
  };

  const deleteBook = (isbn) => {
    setBooks((prev) => prev.filter((b) => b.isbn !== isbn));
    showAlert("Book Removed!", "success");
  };

  return (
    <div className="container">
      <h1>Add Book</h1>

      <div className="alert-container">
        {alert && <Alert alert={alert} />}
      </div>

      

      <BookForm onAddBook={addBook} />

      <BookList books={books} onDelete={deleteBook} />
    </div>
  );
}