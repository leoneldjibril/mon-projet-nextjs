export default function Contact(){
    return(
        <div>
            <h1 className="txt= center">CONTACTEZ-NOUS</h1><br />
            <label htmlFor="">Nom</label><input type="name" placeholder="Nom" /><br />
            <label htmlFor="">Prenom</label><input type="name" placeholder="prenom" /><br />
            <label htmlFor="">E-mail</label><input type="mail"placeholder="E-mail" /><br />
            <label htmlFor="">Mot de pass</label><input type="password"placeholder="password" />

        </div>
    )
}