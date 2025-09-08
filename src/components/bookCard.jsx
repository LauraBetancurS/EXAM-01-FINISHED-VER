const BookCard = ({ book, onLike, onRemove }) => {
  return (
    <>
      <h1>{book.title}</h1>
      <p>{Array.isArray(book.author_name) ? book.author_name.join(", ") : book.author_name}</p>
      <p>{book.first_publish_year}</p>

      {onRemove ? (
        <button onClick={() => onRemove(book)}>Borrar</button>
      ) : (
        <button onClick={() => onLike(book)}>Me gusta</button>
      )}
    </>
  );
};

export default BookCard;
