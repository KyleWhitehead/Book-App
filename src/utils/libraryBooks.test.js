import { addBookToLibrary, getLibraryBooks } from "./libraryBooks";

beforeEach(() => {
  window.localStorage.clear();
});

test("saves books for the Library page with unread status", () => {
  const book = { id: "book-1", title: "The Lean Startup", author: "Eric Ries" };

  expect(addBookToLibrary(book)).toEqual([
    { ...book, pages: null, read: false },
  ]);
  expect(getLibraryBooks()).toEqual([{ ...book, pages: null, read: false }]);
});

test("does not add the same book more than once", () => {
  const book = { id: "book-1", title: "The Lean Startup", author: "Eric Ries" };

  addBookToLibrary(book);
  addBookToLibrary(book);

  expect(getLibraryBooks()).toHaveLength(1);
});
