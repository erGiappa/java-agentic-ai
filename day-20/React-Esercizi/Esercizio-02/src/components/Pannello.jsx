function Pannello({ titolo, children }) {
  return (
    <div className="pannello">

      <h2>{titolo}</h2>

      <div>
        {children}
      </div>

    </div>
  );
}

export default Pannello;