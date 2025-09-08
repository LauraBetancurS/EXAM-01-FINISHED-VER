import BookCard from "./bookCard.jsx";

const BookCardList = ({
  books,
  onLike,
  onRemove,
  onChangeStatus,
  onChangeNotes,
  onToggleEdit,
  onChangeCustomTitle,
}) => {
  return (
    <>
      {books.map((book) => (
        <BookCard
          key={book.key}
          book={book}
          onLike={onLike}
          onRemove={onRemove}
          onChangeStatus={onChangeStatus}
          onChangeNotes={onChangeNotes}
          onToggleEdit={onToggleEdit}
          onChangeCustomTitle={onChangeCustomTitle}
        />
      ))}
    </>
  );
};

export default BookCardList;
