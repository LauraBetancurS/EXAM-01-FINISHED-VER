import { useState } from "react";
import BookCardList from "./components/bookCardList.jsx";
import "./App.css";

function App() {
  const [books, setbooks] = useState([]);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [likedbooks, setlikedbooks] = useState([]);

  function handleLike(book) {
    setlikedbooks((prev) => {
      if (prev.some((b) => b.key === book.key)) return prev;
      return [
        ...prev, 
        { 
          ...book, 
          status: "Pendiente", 
          notes: "",
          customTitle: book.title,
          isEditing: false
        }
      ];
    });
    setbooks((prev) => prev.filter((b) => b.key !== book.key));
  }

  function handleRemove(book) {
    setlikedbooks((prev) => prev.filter((b) => b.key !== book.key));
  }

  function handleStatusChange(bookKey, newStatus) {
    setlikedbooks((prev) =>
      prev.map((b) => (b.key === bookKey ? { ...b, status: newStatus } : b))
    );
  }

  function handleNotesChange(bookKey, newNotes) {
    setlikedbooks((prev) =>
      prev.map((b) => (b.key === bookKey ? { ...b, notes: newNotes } : b))
    );
  }

  function handleToggleEdit(bookKey) {
    setlikedbooks((prev) =>
      prev.map((b) =>
        b.key === bookKey ? { ...b, isEditing: !b.isEditing } : b
      )
    );
  }

  function handleCustomTitleChange(bookKey, newTitle) {
    setlikedbooks((prev) =>
      prev.map((b) =>
        b.key === bookKey ? { ...b, customTitle: newTitle } : b
      )
    );
  }

  const handleSearch = () => {
    fetch(`https://openlibrary.org/search.json?q=${search}&limit=10`)
      .then((res) => res.json())
      .then((datos) => setbooks(datos.docs))
      .catch((error) => setError(error));
  };

  return (
    <>
      <div>
        <input
          type="text"
          placeholder="Search book"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button onClick={handleSearch}>buscar</button>

        <BookCardList books={books} onLike={handleLike} />

        <h1>Libros guardados</h1>

        {likedbooks.length === 0 ? (
          <p>No hay libros guardados aún.</p>
        ) : (
          <BookCardList
            books={likedbooks}
            onRemove={handleRemove}
            onChangeStatus={handleStatusChange}
            onChangeNotes={handleNotesChange}
            onToggleEdit={handleToggleEdit}
            onChangeCustomTitle={handleCustomTitleChange}
          />
        )}
      </div>
    </>
  );
}

export default App;
