import BookCard from "./bookCard.jsx";

const BookCardList = ({ books, onLike, onRemove }) => {
  return (
    <>
      {books.map((book) => (
        <BookCard
          key={book.key}
          book={book}
          onLike={onLike}
          onRemove={onRemove}
        />
      ))}
    </>
  );
};

export default BookCardList;
