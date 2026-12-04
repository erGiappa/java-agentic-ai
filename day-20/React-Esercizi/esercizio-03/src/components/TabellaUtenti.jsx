
function TabellaUtenti({ utenti }) {

  return (

    <table>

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

  );

}

export default TabellaUtenti;
