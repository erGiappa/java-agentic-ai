
import { useState } from "react";

function CambioColore() {
  const [colore, setColore] = useState("white");

  return (
    <div>
      <h2>Cambia il colore di sfondo</h2>

      <button onClick={() => setColore("red")}>
        Rosso
      </button>

      <button onClick={() => setColore("blue")}>
        Blu
      </button>

      <button onClick={() => setColore("green")}>
        Verde
      </button>

      <button onClick={() => setColore("yellow")}>
        Giallo
      </button>

      <div
        style={{
          backgroundColor: colore,
          padding: "50px",
          marginTop: "20px"
        }}
      >
        <h3>Il mio contenitore</h3>
      </div>
    </div>
  );
}

export default CambioColore;
