import { useEffect, useState } from "react";

function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(response => response.json())
      .then(data => {
        setUsuarios(data);
        setCarregando(false);
      })
      .catch(error => {
        console.error("Erro ao buscar usuários:", error);
        setCarregando(false);
      });
  }, []);

  return (
    <div>
      <h2>Lista de Usuários</h2>

      {carregando && <p>Carregando usuários...</p>}

      {!carregando && (
        <ul>
          {usuarios.map(usuario => (
            <li key={usuario.id}>{usuario.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Usuarios;