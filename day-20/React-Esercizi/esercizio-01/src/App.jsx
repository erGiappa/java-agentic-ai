import "./App.css";
import Header from "./components/Header";
import MainContent from "./components/MainContent";
import Footer from "./components/Footer";
import Contatore from "./components/Contatore";
import Toggle from "./components/Toggle";
import CambioColore from "./components/CambioColore";

function App() {

  // ESERCIZIO 1.1
  const nome = "John Michael";

  // ESERCIZIO 1.3
  const eta = 30;
  const hobby = ["Calcio", "Chitarra", "Cucina", "Programmazione"];
  const ora = new Date().getHours();

  return (
    <div className="app">

      {/* ESERCIZIO 1.2 - HEADER */}
      <Header />

      <main className="container">

        {/* ESERCIZIO 1.1 - PRESENTAZIONE */}
        <section className="sezione">
          <h1>Ciao, sono {nome}!</h1>

          <p>
            Sono uno studente di React e sto imparando
            a creare applicazioni web.
          </p>

          <img
            src="https://picsum.photos/500/300"
            alt="Immagine casuale"
            className="immagine"
          />
        </section>

        {/* ESERCIZIO 1.3 - JAVASCRIPT E JSX */}
        <section className="sezione">
          <h2>Il mio profilo</h2>

          <p>
            {`Mi chiamo ${nome} e ho ${eta} anni.`}
          </p>

          <h3>
            {ora < 12
              ? "Buongiorno"
              : ora < 17
                ? "Buon pomeriggio"
                : "Buonasera"}
          </h3>

          <h3>I miei hobby:</h3>

          <ul>
            {hobby.map((singoloHobby) => (
              <li key={singoloHobby}>
                {singoloHobby}
              </li>
            ))}
          </ul>
        </section>

        {/* ESERCIZIO 1.4 - CONTATORE */}
        <section className="sezione">
          <Contatore />
        </section>

        {/* ESERCIZIO 1.5 - TOGGLE */}
        <section className="sezione">
          <Toggle />
        </section>

        {/* ESERCIZIO 1.6 - CAMBIO COLORE */}
        <section className="sezione">
          <CambioColore />
        </section>

        {/* ESERCIZIO 1.2 - MAIN CONTENT */}
        <section className="sezione">
          <MainContent />
        </section>

      </main>

      {/* ESERCIZIO 1.2 - FOOTER */}
      <Footer />

    </div>
  );

  
}

export default App;

