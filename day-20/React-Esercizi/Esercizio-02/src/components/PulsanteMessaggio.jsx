function PulsanteMessaggio({ onInvia }) {
  return (
    <div>

      <button onClick={() => onInvia("Ciao!")}>
        Ciao!
      </button>

      <button onClick={() => onInvia("Buongiorno!")}>
        Buongiorno!
      </button>

      <button onClick={() => onInvia("Arrivederci!")}>
        Arrivederci!
      </button>

    </div>
  );
}

export default PulsanteMessaggio;