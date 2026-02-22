import { useEffect, useState } from "react";

function FilmesEmCartaz() {
  const [filmes, setFilmes] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/filmes")
      .then(response => response.json())
      .then(data => setFilmes(data));
  }, []);

  return (
    <div>
      <h2>🎬 Filmes em cartaz</h2>

      <ul>
        {filmes.map(filme => (
          <li key={filme.id}>
            {filme.titulo} ⭐ {filme.nota}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FilmesEmCartaz;
