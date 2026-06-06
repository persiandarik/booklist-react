const KEY = "books";

export const getBooksFromStorage = () => {
  return JSON.parse(localStorage.getItem(KEY)) || [];
};

export const saveBooksToStorage = (books) => {
  localStorage.setItem(KEY, JSON.stringify(books));
};