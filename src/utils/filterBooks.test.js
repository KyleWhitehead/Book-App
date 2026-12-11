import filterBooks from "./filterBooks";

const books = [
  { title: "The Lean Startup", author: "Eric Ries", subTitle: "Innovation" },
  { title: "Atomic Habits", author: "James Clear", subTitle: "Small changes" },
];

test("filters books case-insensitively by title, author, or subtitle", () => {
  expect(filterBooks(books, "LEAN")).toEqual([books[0]]);
  expect(filterBooks(books, "james")).toEqual([books[1]]);
  expect(filterBooks(books, "changes")).toEqual([books[1]]);
});

test("returns all books when the search term is empty or whitespace", () => {
  expect(filterBooks(books, "")).toEqual(books);
  expect(filterBooks(books, "   ")).toEqual(books);
});
