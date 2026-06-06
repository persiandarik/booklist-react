import { useState } from "react";

export default function BookForm({ onAddBook }) {
  const [form, setForm] = useState({
    title: "",
    author: "",
    isbn: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title || !form.author || !form.isbn) return;

    onAddBook(form);
    setForm({ title: "", author: "", isbn: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        name="title"
        placeholder="Title"
        value={form.title}
        onChange={handleChange}
      />
      <input
        name="author"
        placeholder="Author"
        value={form.author}
        onChange={handleChange}
      />
      <input
        name="isbn"
        placeholder="ISBN"
        value={form.isbn}
        onChange={handleChange}
      />

      <button type="submit">Submit</button>
    </form>
  );
}