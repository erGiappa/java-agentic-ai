function UserCard({ nome, ruolo, avatar}){
    return (
        <div className="user-card">

            <img src={avatar} alt={nome} />

            <h3>{nome}</h3>

            <p>{ruolo}</p>

        </div>
    );
}

export default UserCard;