function Card({titolo, descrizione, immagine}){
    return (
        <div className="card">
            <img src={immagine} alt={titolo} />
            <h2>{titolo}</h2>
            <p>{descrizione}</p>
        </div>
    );
}

export default Card;