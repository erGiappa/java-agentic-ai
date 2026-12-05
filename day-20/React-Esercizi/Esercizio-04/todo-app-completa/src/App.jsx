
import { useState } from 'react';
import './App.css';

function App() {

  // STATI
  const [tasks, setTasks] = useState([]);
  const [nuovoTask, setNuovoTask] = useState("");
  const [filtro, setFiltro] = useState("tutti");


  // AGGIUNGERE UN TASK
  function aggiungiTask() {

    if (nuovoTask.trim() === "") {
      return;
    }

    const task = {
      id: Date.now(),
      testo: nuovoTask,
      completato: false
    };

    setTasks([...tasks, task]);

    setNuovoTask("");
  }


  // COMPLETARE UN TASK
  function completaTask(id) {

    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completato: !task.completato }
          : task
      )
    );

  }


  // RIMUOVERE UN TASK
  function rimuoviTask(id) {

    setTasks(
      tasks.filter((task) => task.id !== id)
    );

  }


  // CANCELLARE I COMPLETATI
  function cancellaCompletati() {

    setTasks(
      tasks.filter((task) => !task.completato)
    );

  }


  // FILTRARE I TASK
  const tasksFiltrati = tasks.filter((task) => {

    if (filtro === "attivi") {
      return !task.completato;
    }

    if (filtro === "completati") {
      return task.completato;
    }

    return true;

  });


  // CONTATORE
  const taskRimasti = tasks.filter(
    (task) => !task.completato
  ).length;


  // HTML / JSX
  return (

    <div className="container">

      <h1>Todo App Completa</h1>


      {/* INPUT E AGGIUNTA */}

      <div className="input-container">

        <input
          type="text"
          placeholder="Scrivi un nuovo task..."
          value={nuovoTask}
          onChange={(e) => setNuovoTask(e.target.value)}
        />

        <button onClick={aggiungiTask}>
          Aggiungi
        </button>

      </div>


      {/* FILTRI */}

      <div className="filters">

        <button onClick={() => setFiltro("tutti")}>
          Tutti
        </button>

        <button onClick={() => setFiltro("attivi")}>
          Attivi
        </button>

        <button onClick={() => setFiltro("completati")}>
          Completati
        </button>

      </div>


      {/* LISTA TASK */}

      <ul className="task-list">

        {tasksFiltrati.map((task) => (

          <li key={task.id}>

            <input
              type="checkbox"
              checked={task.completato}
              onChange={() => completaTask(task.id)}
            />

            <span className={task.completato ? "completato" : ""}>
              {task.testo}
            </span>

            <button
              className="delete-button"
              onClick={() => rimuoviTask(task.id)}
            >
              Rimuovi
            </button>

          </li>

        ))}

      </ul>


      {/* CONTATORE */}

      <p className="counter">
        {taskRimasti} task rimasti
      </p>


      {/* CANCELLA COMPLETATI */}

      <button
        className="clear-button"
        onClick={cancellaCompletati}
      >
        Cancella completati
      </button>

    </div>

  );

}

export default App;

