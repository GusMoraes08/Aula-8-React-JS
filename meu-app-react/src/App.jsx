function App() {
  const salvarLocalStorage = () => {
    localStorage.setItem("usuario", "Luiz Gustavo");
  };

  const buscarLocalStorage = () => {
    const usuario = localStorage.getItem("usuario");
    
    console.log(usuario);
  };

  const removerLocalStorage = () => {
    localStorage.removeItem("usuario");
  };

  const salvarSessionStorage = () => {
    sessionStorage.setItem("usuario", "Luiz Gustavo");
  };

  const buscarSessionStorage = () => {
    const usuario = sessionStorage.getItem("usuario");
    
    console.log(usuario);
  }

  const removerSessionStorage = () => {
    sessionStorage.removeItem("usuario");
  }

  const salvarCookie = () => {
    document.cookie = "token=abc123; path=/";
  };

  const buscarCookie = () => {
    console.log(document.cookie);
  };

  const removerCookie = () => {
    document.cookie = "token=abc123; max-age=0; path=/";
  };
  
  return (
    <>
      <h1>Local Storage</h1>

      <button onClick={salvarLocalStorage}>Salvar Local Storage</button>
      <button onClick={buscarLocalStorage}>Buscar Local Storage</button>
      <button onClick={removerLocalStorage}>Remover Local Storage</button>
      
      <h1>Session Storage</h1>

      <button onClick={salvarSessionStorage}>Salvar Session Storage</button>
      <button onClick={buscarSessionStorage}>Buscar Session Storage</button>
      <button onClick={removerSessionStorage}>Remover Session Storage</button>

      <h1>Cookie</h1>

      <button onClick={salvarCookie}>Salvar Cookie</button>
      <button onClick={buscarCookie}>Buscar Cookie</button>
      <button onClick={removerCookie}>Remover Cookie</button>
    </>
  )
}

export default App