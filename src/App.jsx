import { useState } from "react";
import BookCardList from "./components/bookCardList.jsx";
import "./App.css";

function App() {
  const [books, setbooks] = useState([]);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [likedbooks, setlikedbooks] = useState([]);

  // 1) Like: añade a favoritos y quita de la lista principal
  function handleLike(book) {
    setlikedbooks((prev) => {
      // Evita duplicados por key
      if (prev.some((b) => b.key === book.key)) return prev;
      return [...prev, book];
    });
    setbooks((prev) => prev.filter((b) => b.key !== book.key));
  }

  // 2) Remove: borra de favoritos
  function handleRemove(book) {
    setlikedbooks((prev) => prev.filter((b) => b.key !== book.key));
    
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

        {/* Lista principal: muestra botón "Me gusta" */}
        <BookCardList books={books} onLike={handleLike} />

        <h1>libros en mi librería que me gustan</h1>

        <BookCardList books={likedbooks} onRemove={handleRemove} />
      </div>
    </>
  );
}

export default App;
