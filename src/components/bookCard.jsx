const BookCard = ({ book, onLike, onRemove, onChangeStatus, onChangeNotes }) => {
  const authors = Array.isArray(book.author_name)
    ? book.author_name.join(", ")
    : book.author_name;

  return (
    <>
      <h1>{book.title}</h1>
      <p>{authors}</p>
      <p>{book.first_publish_year}</p>

    
      {onChangeStatus && (
        <div>
          <label>
            Estado de lectura:{" "}
            <select
              value={book.status}                        
              onChange={(e) => onChangeStatus(book.key, e.target.value)}
            >
              <option value="Pendiente">Pendiente</option>
              <option value="Leyendo">Leyendo</option>
              <option value="Terminado">Terminado</option>
            </select>
          </label>
        </div>
      )}

      {onChangeNotes && (
        <div>
          <label>
            Notas personales:
            <textarea
              value={book.notes}                           
              onChange={(e) => onChangeNotes(book.key, e.target.value)}
              placeholder="Escribe tus apuntes..."
            />
          </label>
        </div>
      )}

     
      {onRemove ? (
        <button onClick={() => onRemove(book)}>Borrar</button>
      ) : (
        <button onClick={() => onLike(book)}>Me gusta</button>
      )}
    </>
  );
};

export default BookCard;
