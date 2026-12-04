
function Header({ temaScuro, cambiaTema }) {

  return (

    <header className="header">

      <h1>My React App</h1>

      <button onClick={cambiaTema}>

        {temaScuro ? "☀️ Tema chiaro" : "🌙 Tema scuro"}

      </button>

    </header>

  );

}

export default Header;
