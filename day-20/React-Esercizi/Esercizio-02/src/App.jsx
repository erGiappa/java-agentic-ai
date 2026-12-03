
import { useState } from "react";

import Card from "./components/Card";
import UserCard from "./components/UserCard";
import Pannello from "./components/Pannello";
import PulsanteMessaggio from "./components/PulsanteMessaggio";

import "./App.css";

function App() {

  // ESERCIZIO 2.5 - STATO MESSAGGIO
  const [messaggio, setMessaggio] = useState("");

  // ESERCIZIO 2.6 - STATO CATEGORIA
  const [categoriaAttiva, setCategoriaAttiva] = useState("Tutti");

  // ESERCIZIO 2.1 - CARD
  const cardProdotti = [
    {
      id: 1,
      titolo: "Mela",
      descrizione: "Una mela rossa e succosa.",
      immagine: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400"
    },
    {
      id: 2,
      titolo: "Banana",
      descrizione: "Una banana fresca e dolce.",
      immagine: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400"
    },
    {
      id: 3,
      titolo: "Fragola",
      descrizione: "Una fragola gustosa.",
      immagine: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400"
    },
    {
      id: 4,
      titolo: "Arancia",
      descrizione: "Un'arancia ricca di vitamina C.",
      immagine: "https://images.unsplash.com/photo-1547514701-42782101795e?w=400"
    }
  ];

  // ESERCIZIO 2.2 - LISTA PRODOTTI
  const prodotti = [
    { id: 1, nome: "Laptop", prezzo: 1200, disponibile: true },
    { id: 2, nome: "Mouse", prezzo: 25, disponibile: true },
    { id: 3, nome: "Tastiera", prezzo: 80, disponibile: false },
    { id: 4, nome: "Monitor", prezzo: 300, disponibile: true },
    { id: 5, nome: "Cuffie", prezzo: 60, disponibile: false },
    { id: 6, nome: "Webcam", prezzo: 45, disponibile: true }
  ];

  // ESERCIZIO 2.3 - UTENTI
  const utenti = [
    {
      id: 1,
      nome: "Mario",
      ruolo: "Frontend Developer",
      avatar: "https://i.pravatar.cc/150?img=12"
    },
    {
      id: 2,
      nome: "Giulia",
      ruolo: "Designer",
      avatar: "https://i.pravatar.cc/150?img=47"
    },
    {
      id: 3,
      nome: "Luca",
      ruolo: "Backend Developer",
      avatar: "https://i.pravatar.cc/150?img=11"
    },
    {
      id: 4,
      nome: "Sara",
      ruolo: "Project Manager",
      avatar: "https://i.pravatar.cc/150?img=44"
    },
    {
      id: 5,
      nome: "Andrea",
      ruolo: "UX Designer",
      avatar: "https://i.pravatar.cc/150?img=13"
    }
  ];

  // ESERCIZIO 2.6 - PRODOTTI PER CATEGORIA
  const prodottiCategoria = [
    { id: 1, nome: "Mela", categoria: "Frutta" },
    { id: 2, nome: "Banana", categoria: "Frutta" },
    { id: 3, nome: "Carota", categoria: "Verdura" },
    { id: 4, nome: "Zucchina", categoria: "Verdura" },
    { id: 5, nome: "Latte", categoria: "Latticini" },
    { id: 6, nome: "Formaggio", categoria: "Latticini" }
  ];

  // FILTRO
  const prodottiFiltrati = categoriaAttiva === "Tutti"
    ? prodottiCategoria
    : prodottiCategoria.filter(
        (prodotto) => prodotto.categoria === categoriaAttiva
      );

  return (
    <div className="container">

      <h1>Riepilogo React - Livello 2</h1>

      {/* ESERCIZIO 2.1 */}
      <section>
        <h2>2.1 - Card con props</h2>

        <div className="cards-container">
          {cardProdotti.map((card) => (
            <Card
              key={card.id}
              titolo={card.titolo}
              descrizione={card.descrizione}
              immagine={card.immagine}
            />
          ))}
        </div>
      </section>

      {/* ESERCIZIO 2.2 */}
      <section>
        <h2>2.2 - Lista prodotti</h2>

        <table>
          <thead>
            <tr>
              <th>Nome</th>
              <th>Prezzo</th>
              <th>Disponibilità</th>
            </tr>
          </thead>

          <tbody>
            {prodotti.map((prodotto) => (
              <tr
                key={prodotto.id}
                className={!prodotto.disponibile ? "esaurito" : ""}
              >
                <td>{prodotto.nome}</td>

                <td>
                  {prodotto.disponibile
                    ? prodotto.prezzo + " €"
                    : "Esaurito"}
                </td>

                <td>
                  {prodotto.disponibile
                    ? "Disponibile"
                    : "Non disponibile"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* ESERCIZIO 2.3 */}
      <section>
        <h2>2.3 - Lista utenti</h2>

        <div className="users-container">
          {utenti.map((utente) => (
            <UserCard
              key={utente.id}
              nome={utente.nome}
              ruolo={utente.ruolo}
              avatar={utente.avatar}
            />
          ))}
        </div>
      </section>

      {/* ESERCIZIO 2.4 */}
      <section>
        <h2>2.4 - Props children</h2>

        <Pannello titolo="Presentazione">
          <p>Ciao! Sto imparando React.</p>
        </Pannello>

        <Pannello titolo="I miei hobby">
          <ul>
            <li>Calcio</li>
            <li>Musica</li>
            <li>Viaggi</li>
          </ul>
        </Pannello>

        <Pannello titolo="I miei obiettivi">
          <p>Imparare JavaScript e React.</p>
        </Pannello>
      </section>

      {/* ESERCIZIO 2.5 */}
      <section>
        <h2>2.5 - Comunicazione figlio e padre</h2>

        <PulsanteMessaggio onInvia={setMessaggio} />

        <p>Messaggio ricevuto: {messaggio}</p>
      </section>

      {/* ESERCIZIO 2.6 */}
      <section>
        <h2>2.6 - Filtro per categoria</h2>

        <div>
          <button onClick={() => setCategoriaAttiva("Tutti")}>
            Tutti
          </button>

          <button onClick={() => setCategoriaAttiva("Frutta")}>
            Frutta
          </button>

          <button onClick={() => setCategoriaAttiva("Verdura")}>
            Verdura
          </button>

          <button onClick={() => setCategoriaAttiva("Latticini")}>
            Latticini
          </button>
        </div>

        <ul>
          {prodottiFiltrati.map((prodotto) => (
            <li key={prodotto.id}>
              {prodotto.nome} - {prodotto.categoria}
            </li>
          ))}
        </ul>
      </section>

    </div>
  );
}

export default App;
