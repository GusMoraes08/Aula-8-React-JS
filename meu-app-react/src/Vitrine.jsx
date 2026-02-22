import { useEffect, useState } from "react";

function Vitrine() {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    fetch("http://localhost:3001/produtos")
      .then((response) => response.json())
      .then((data) => {
        setProdutos(data);
        setCarregando(false);
      })
      .catch((error) => {
        console.error("Erro ao buscar produtos:", error);
        setCarregando(false);
      });
  }, []);

  return (
    <div>
      <h2>Vitrine de Produtos</h2>

      {carregando && <p>Carregando produtos...</p>}

      {!carregando && produtos.map((produto) => (
        <div key={produto.id} style={{
          border: "1px solid #ccc",
          padding: "10px",
          margin: "10px",
          width: "200px"
        }}>
          <img src={produto.imagem} alt={produto.nome} width="100%" />
          <h3>{produto.nome}</h3>
          <p>R$ {produto.preco.toFixed(2)}</p>
        </div>
      ))}
    </div>
  );
}

export default Vitrine;
