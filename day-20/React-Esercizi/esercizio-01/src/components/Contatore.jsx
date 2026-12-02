
import { useState } from "react";

function Contatore() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Il mio contatore</h2>

      <h3>{count}</h3>

      <button onClick={() => setCount(count + 1)}>
        +1
      </button>

      <button onClick={() => setCount(count - 1)}>
        -1
      </button>

      <button onClick={() => setCount(0)}>
        Reset
      </button>

      <button onClick={() => setCount(count + 5)}>
        +5
      </button>
    </div>
  );
}

export default Contatore;

