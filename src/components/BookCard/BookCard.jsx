import react from "react";

const BookCard = ({ book }) => {
  return (
    <div className="book-card">
      <img src={book.imageLink} alt={book.title} />
      <h3>{book.title}</h3>
      <p>{book.author}</p>
    </div>
  );
};

export default BookCard;