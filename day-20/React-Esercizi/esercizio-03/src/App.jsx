
import { useState, useEffect } from "react";
import "./App.css"; 



// ESERCIZIO 3.1 - INPUT IN TEMPO REALE
// Concetti: useState, value, onChange, length, toUpperCase

function Esercizio31() {

  // Stato che contiene il testo inserito
  const [testo, setTesto] = useState("");

  return (
    <section>
      <h2>3.1 - Input in tempo reale</h2>

      {/* Input controllato */}
      <input
        type="text"
        placeholder="Scrivi qualcosa..."
        value={testo}
        onChange={(e) => setTesto(e.target.value)}
      />

      {/* Visualizziamo il testo */}
      <p>Testo digitato: {testo}</p>

      {/* Contiamo i caratteri */}
      <p>Numero caratteri: {testo.length}</p>

      {/* Convertiamo il testo in maiuscolo */}
      <p>Maiuscolo: {testo.toUpperCase()}</p>
    </section>
  );
}


// ESERCIZIO 3.2 - LISTA DELLA SPESA
// Concetti: useState, array, spread, map, filter, key


function Esercizio32() {

  // Stato che contiene la lista dei prodotti
  const [lista, setLista] = useState([]);

  // Stato che contiene il testo dell'input
  const [nuovoElemento, setNuovoElemento] = useState("");

  // Funzione per aggiungere un prodotto
  const aggiungiElemento = () => {

    // Evitiamo di aggiungere stringhe vuote
    if (nuovoElemento.trim() === "") return;

    // Creiamo un nuovo oggetto con ID e nome
    const nuovo = {
      id: Date.now(),
      nome: nuovoElemento.trim()
    };

    // Creiamo un nuovo array con tutti i prodotti
    // precedenti e il nuovo prodotto
    setLista((prevLista) => [...prevLista, nuovo]);

    // Svuotiamo l'input
    setNuovoElemento("");
  };

  // Funzione per rimuovere un prodotto
  const rimuoviElemento = (id) => {

    // filter mantiene tutti gli elementi
    // il cui ID è diverso da quello selezionato
    setLista((prevLista) =>
      prevLista.filter((item) => item.id !== id)
    );
  };

  return (
    <section>
      <h2>3.2 - Lista della spesa</h2>

      {/* Input controllato */}
      <input
        type="text"
        placeholder="Inserisci un prodotto..."
        value={nuovoElemento}
        onChange={(e) => setNuovoElemento(e.target.value)}
      />

      <button onClick={aggiungiElemento}>
        Aggiungi
      </button>

      {/* Visualizziamo la lista */}
      <ul>
        {lista.map((item) => (

          <li key={item.id}>
            {item.nome}

            <button onClick={() => rimuoviElemento(item.id)}>
              Rimuovi
            </button>
          </li>

        ))}
      </ul>

      {/* Messaggio quando la lista è vuota */}
      {lista.length === 0 && (
        <p>La lista è vuota</p>
      )}

    </section>
  );
}


// ESERCIZIO 3.3 - FORM DI REGISTRAZIONE
// Concetti: oggetti, handler generico, validazione, submit

function Esercizio33() {

  // Un unico oggetto contiene tutti i campi
  const [form, setForm] = useState({
    nome: "",
    email: "",
    password: "",
    confermaPassword: ""
  });

  // Handler generico per tutti gli input
  const handleChange = (e) => {

    // Recuperiamo name e value dall'input
    const { name, value } = e.target;

    // Copiamo il vecchio oggetto e aggiorniamo
    // soltanto la proprietà interessata
    setForm((prevForm) => ({
      ...prevForm,
      [name]: value
    }));
  };

  // Controlliamo gli errori della password
  const passwordErrore =
    form.password.length > 0 &&
    form.password.length < 8;

  // Controlliamo che le password coincidano
  const confermaErrore =
    form.confermaPassword.length > 0 &&
    form.password !== form.confermaPassword;

  // Controlliamo che tutti i campi siano validi
  const emailValida =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);

  const formValido =
    form.nome.trim() !== "" &&
    emailValida &&
    form.password.length >= 8 &&
    form.password === form.confermaPassword;

  // Gestiamo l'invio del form
  const handleSubmit = (e) => {

    // Evitiamo il reload della pagina
    e.preventDefault();

    if (!formValido) return;

    // Stampiamo i dati nella console
    // In un'app reale non registrare la password nei log
    console.log("Dati registrazione:", form);

    alert("Registrazione completata!");
  };

  return (
    <section>
      <h2>3.3 - Form di registrazione</h2>

      <form onSubmit={handleSubmit}>

        {/* Campo nome */}
        <input
          type="text"
          name="nome"
          placeholder="Nome"
          value={form.nome}
          onChange={handleChange}
          required
        />

        {/* Campo email */}
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        {/* Campo password */}
        <input
          type="password"
          name="password"
          placeholder="Password (minimo 8 caratteri)"
          value={form.password}
          onChange={handleChange}
          required
        />

        {passwordErrore && (
          <p style={{ color: "red" }}>
            La password deve avere almeno 8 caratteri.
          </p>
        )}

        {/* Conferma password */}
        <input
          type="password"
          name="confermaPassword"
          placeholder="Conferma password"
          value={form.confermaPassword}
          onChange={handleChange}
          required
        />

        {confermaErrore && (
          <p style={{ color: "red" }}>
            Le password non coincidono.
          </p>
        )}

        {/* Il pulsante è attivo solo se il form è valido */}
        <button type="submit" disabled={!formValido}>
          Registrati
        </button>

      </form>
    </section>
  );
}


// ESERCIZIO 3.4 - FETCH UTENTI AL MOUNT
// Concetti: useEffect, fetch, async/await, try/catch


function Esercizio34() {

  // Stato degli utenti
  const [utenti, setUtenti] = useState([]);

  // Stato del caricamento
  const [caricamento, setCaricamento] = useState(true);

  // Stato degli errori
  const [errore, setErrore] = useState(null);

  // useEffect con array vuoto:
  // esegue il recupero dei dati al montaggio
  useEffect(() => {

    // Funzione asincrona per recuperare gli utenti
    const recuperaUtenti = async () => {

      try {

        // Effettuiamo la richiesta HTTP
        const risposta = await fetch(
          "https://dummyjson.com/users?limit=10"
        );

        // Controlliamo se la risposta HTTP è valida
        if (!risposta.ok) {
          throw new Error("Errore nel recupero degli utenti");
        }

        // Convertiamo la risposta in JSON
        const dati = await risposta.json();

        // Salviamo gli utenti nello stato
        setUtenti(dati.users);

      } catch (error) {

        // Gestiamo eventuali errori
        setErrore(error.message);

      } finally {

        // Terminiamo il caricamento
        setCaricamento(false);

      }
    };

    recuperaUtenti();

  }, []);

  // Mostriamo il caricamento
  if (caricamento) {
    return <p>Caricamento utenti...</p>;
  }

  // Mostriamo eventuali errori
  if (errore) {
    return <p style={{ color: "red" }}>{errore}</p>;
  }

  return (
    <section>
      <h2>3.4 - Lista utenti</h2>

      <p>Utenti caricati: {utenti.length}</p>

      {/* Tabella degli utenti */}
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Email</th>
            <th>Età</th>
          </tr>
        </thead>

        <tbody>
          {utenti.map((utente) => (
            <tr key={utente.id}>
              <td>
                {utente.firstName} {utente.lastName}
              </td>
              <td>{utente.email}</td>
              <td>{utente.age}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}


// ESERCIZIO 3.5 - RICERCA PRODOTTI IN TEMPO REALE
// Concetti: useEffect con dipendenze, fetch, map, API

function Esercizio35() {

  // Termine inserito nell'input
  const [termine, setTermine] = useState("");

  // Risultati della ricerca
  const [prodotti, setProdotti] = useState([]);

  // Stato del caricamento
  const [caricamento, setCaricamento] = useState(false);

  // Stato degli errori
  const [errore, setErrore] = useState(null);

  // useEffect si riesegue quando cambia termine
  useEffect(() => {

    // Se il campo è vuoto, cancelliamo i risultati
    if (termine.trim() === "") {
      setProdotti([]);
      setErrore(null);
      setCaricamento(false);
      return;
    }

    // Controller per annullare una richiesta precedente
    const controller = new AbortController();

    const cercaProdotti = async () => {

      setCaricamento(true);
      setErrore(null);

      try {

        // Richiesta dinamica all'API
        const risposta = await fetch(
          `https://dummyjson.com/products/search?q=${encodeURIComponent(termine)}`,
          { signal: controller.signal }
        );

        if (!risposta.ok) {
          throw new Error("Errore nel recupero dei prodotti");
        }

        // Convertiamo la risposta
        const dati = await risposta.json();

        // Salviamo i prodotti
        setProdotti(dati.products);

      } catch (error) {

        // Ignoriamo gli errori causati dall'annullamento
        if (error.name !== "AbortError") {
          setErrore(error.message);
        }

      } finally {

        // Evitiamo aggiornamenti dopo l'annullamento
        if (!controller.signal.aborted) {
          setCaricamento(false);
        }

      }
    };

    cercaProdotti();

    // Quando cambia termine, annulliamo la richiesta precedente
    return () => {
      controller.abort();
    };

  }, [termine]);

  return (
    <section>
      <h2>3.5 - Ricerca prodotti</h2>

      {/* Input di ricerca controllato */}
      <input
        type="text"
        placeholder="Cerca un prodotto..."
        value={termine}
        onChange={(e) => setTermine(e.target.value)}
      />

      {/* Caricamento */}
      {caricamento && <p>Caricamento...</p>}

      {/* Errore */}
      {errore && (
        <p style={{ color: "red" }}>{errore}</p>
      )}

      {/* Risultati */}
      {!caricamento && !errore && (
        <div className="prodotti-grid">

          {prodotti.map((prodotto) => (

            <div className="card" key={prodotto.id}>

              <img
                src={prodotto.thumbnail}
                alt={prodotto.title}
                width="120"
              />

              <h3>{prodotto.title}</h3>

              <p>€ {prodotto.price}</p>

            </div>

          ))}

        </div>
      )}

      {/* Nessun risultato */}
      {!caricamento &&
       !errore &&
       termine.trim() !== "" &&
       prodotti.length === 0 && (
        <p>Nessun prodotto trovato.</p>
      )}

    </section>
  );
}


// ESERCIZIO 3.6 - TEMA CHIARO / SCURO
// Concetti: boolean, props, lifting state up, CSS dinamico


// Componente figlio Header
function Header({ temaScuro, cambiaTema }) {

  return (
    <header>
      <h2>My React App</h2>

      {/* Il figlio richiama la funzione del padre */}
      <button onClick={cambiaTema}>
        {temaScuro ? "☀️ Tema chiaro" : "🌙 Tema scuro"}
      </button>
    </header>
  );
}


// Componente figlio Card
function Card({ temaScuro }) {

  return (
    <div className={`card ${temaScuro ? "card-dark" : "card-light"}`}>

      <h2>Benvenuto!</h2>

      <p>
        Questa card cambia aspetto in base al tema.
      </p>

      <p>
        Tema attuale: {temaScuro ? "Scuro" : "Chiaro"}
      </p>

    </div>
  );
}


// Componente principale dell'esercizio
function Esercizio36() {

  // Stato booleano: false = chiaro, true = scuro
  const [temaScuro, setTemaScuro] = useState(false);

  // Funzione per invertire il tema
  const cambiaTema = () => {
    setTemaScuro((prevTema) => !prevTema);
  };

  // Classe dinamica del contenitore
  const classeTema = temaScuro ? "app dark" : "app light";

  return (
    <div className={classeTema}>

      {/* Passiamo lo stato e la funzione a Header */}
      <Header
        temaScuro={temaScuro}
        cambiaTema={cambiaTema}
      />

      {/* Passiamo lo stato a Card */}
      <Card temaScuro={temaScuro} />

    </div>
  );
}


// APP PRINCIPALE
// Menu per selezionare gli esercizi dal 3.1 al 3.6


function App() {

  // Memorizziamo l'esercizio selezionato
  const [esercizio, setEsercizio] = useState("3.1");

  // Selezioniamo il componente da visualizzare
  const componenti = {
    "3.1": <Esercizio31 />,
    "3.2": <Esercizio32 />,
    "3.3": <Esercizio33 />,
    "3.4": <Esercizio34 />,
    "3.5": <Esercizio35 />,
    "3.6": <Esercizio36 />
  };

  return (
    <div style={{
      maxWidth: "900px",
      margin: "30px auto",
      padding: "20px",
      fontFamily: "Arial, sans-serif"
    }}>

      <h1>React - Livello 3 Medio</h1>

      <p>Seleziona un esercizio da visualizzare:</p>

      {/* Menu di selezione */}
      <div style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "8px",
        marginBottom: "25px"
      }}>

        {Object.keys(componenti).map((numero) => (

          <button
            key={numero}
            onClick={() => setEsercizio(numero)}
            style={{
              padding: "10px 15px",
              backgroundColor:
                esercizio === numero ? "#2563eb" : "#64748b",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer"
            }}
          >
            {numero}
          </button>

        ))}

      </div>

      <hr />

      {/* Visualizziamo l'esercizio selezionato */}
      {componenti[esercizio]}

    </div>
  );
}

export default App;

