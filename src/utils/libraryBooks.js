const LIBRARY_STORAGE_KEY = "book-app-library";

export const getLibraryBooks = () => {
  const storedBooks = window.localStorage.getItem(LIBRARY_STORAGE_KEY);

  if (!storedBooks) {
    return [];
  }

  const books = JSON.parse(storedBooks);

  if (!Array.isArray(books)) {
    throw new Error("Saved library data must be an array.");
  }

  return books;
};

export const addBookToLibrary = (book) => {
  if (!book.id) {
    throw new Error("A book ID is required to save a book.");
  }

  const books = getLibraryBooks();

  if (books.some((savedBook) => savedBook.id === book.id)) {
    return books;
  }

  const updatedBooks = [
    ...books,
    {
      ...book,
      pages: book.pages ?? null,
      read: false,
    },
  ];

  window.localStorage.setItem(
    LIBRARY_STORAGE_KEY,
    JSON.stringify(updatedBooks),
  );

  return updatedBooks;
};

export const removeBookFromLibrary = (bookId) => {
  if (!bookId) {
    throw new Error("A book ID is required to remove a book.");
  }

  const books = getLibraryBooks();
  const updatedBooks = books.filter((book) => book.id !== bookId);

  if (updatedBooks.length !== books.length) {
    window.localStorage.setItem(
      LIBRARY_STORAGE_KEY,
      JSON.stringify(updatedBooks),
    );
  }

  return updatedBooks;
};
