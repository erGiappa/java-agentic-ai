
function Card({ temaScuro }) {

  return (

    <div className={`card ${temaScuro ? "card-dark" : "card-light"}`}>

      <h2>Benvenuto!</h2>

      <p>
        Questa è una card che cambia aspetto
        in base al tema selezionato.
      </p>

      <p>
        Tema attuale: {temaScuro ? "Scuro" : "Chiaro"}
      </p>

    </div>

  );

}

export default Card;
