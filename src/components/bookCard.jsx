const BookCard = ({
  book,
  onLike,
  onRemove,
  onChangeStatus,
  onChangeNotes,
  onToggleEdit,
  onChangeCustomTitle,
}) => {
  const authors = Array.isArray(book.author_name)
    ? book.author_name.join(", ")
    : book.author_name;

  const visibleTitle = book.customTitle || book.title;

  return (
    <>
      <h1>{visibleTitle}</h1>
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

      {onToggleEdit && (
        <div>
          <button onClick={() => onToggleEdit(book.key)}>
            {book.isEditing ? "Listo" : "Editar"}
          </button>

          {book.isEditing && onChangeCustomTitle && (
            <div>
              <label>
                Título personal:
                <input
                  type="text"
                  value={book.customTitle}
                  onChange={(e) =>
                    onChangeCustomTitle(book.key, e.target.value)
                  }
                  placeholder="Escribe tu título personalizado..."
                />
              </label>
            </div>
          )}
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
