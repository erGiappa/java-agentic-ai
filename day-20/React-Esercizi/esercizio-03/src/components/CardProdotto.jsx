
function CardProdotto({ prodotto }) {

  return (

    <div className="card">

      <img
        src={prodotto.thumbnail}
        alt={prodotto.title}
      />

      <div className="card-content">

        <h3>{prodotto.title}</h3>

        <p className="prezzo">
          € {prodotto.price}
        </p>

      </div>

    </div>

  );

}

export default CardProdotto;
