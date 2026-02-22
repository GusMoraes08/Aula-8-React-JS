import { useEffect, useState } from "react";

function Noticias() {
  const [posts, setPosts] = useState([]);
  const [carregando, setCarregando] = useState(true);
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then(response => response.json())
      .then(data => {
        setPosts(data);
        setCarregando(false);
      })
      .catch(error => {
        console.error("Erro ao buscar notícias:", error);
        setCarregando(false);
      });
  }, []);
  
  useEffect(() => {
    if (posts.length > 0) {
      console.log(`Quantidade atual de notícias carregadas: ${posts.length}`);
    }
  }, [posts]);

  return (
    <div>
      <h2>Últimas Notícias</h2>

      {carregando && <p>Carregando...</p>}

      {!carregando && (
        <ul>
          {posts.map(post => (
            <li key={post.id}>{post.title}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Noticias;