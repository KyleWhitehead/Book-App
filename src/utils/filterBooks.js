const filterBooks = (books, searchTerm) => {
  const normalizedSearchTerm = searchTerm.trim().toLowerCase();

  if (!normalizedSearchTerm) {
    return books;
  }

  return books.filter((book) =>
    [book.title, book.author, book.subTitle]
      .filter((value) => typeof value === "string")
      .some((value) => value.toLowerCase().includes(normalizedSearchTerm)),
  );
};

export default filterBooks;
