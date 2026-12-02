
import { useState } from "react";

function Toggle() {
  const [visibile, setVisibile] = useState(true);

  return (
    <div>
      <h2>Mostra e nascondi</h2>

      <button onClick={() => setVisibile(!visibile)}>
        {visibile ? "Nascondi" : "Mostra"}
      </button>

      {visibile && (
        <p>
          Ciao! Questo è il mio primo testo
          che posso mostrare e nascondere
          con React.
        </p>
      )}
    </div>
  );
}

export default Toggle;
