import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import IconUser from '../../medias/img/user.svg'
import IconPW from '../../medias/img/lock.svg'
import IconEyeShow from '../../medias/img/eye_show.svg'
import IconEyeOff from '../../medias/img/eye_off.svg'
import LogoAstoria from '../../medias/img/Astoria.png'

import '../../styles/Auth/Page_CreationProfil.css'

function Créer_Profil(){

    //champs web
    const [Nom, setNom] = useState('');
    const [Prenom, setPrenom] = useState('');
    const [Telephone, setTelephone] = useState('');
    const [Email, setEmail] = useState('');
    const [ChoosePw, setChoosePW] = useState('');
    const [VerifyPW, setVerifyPW] = useState('');

    //hook React, permet de naviguer vers une autre page
    const navigate = useNavigate();

    //écran de chargement
    const [loading, setLoading] = useState(false);
    
    //vérifie si tous les chmaps ont été remplis par l'utilisateur
    function EstRempli(){
        let EstRempli = false;
        if (Nom === '')
            alert("Le nom n'a pas été rempli");
        else if (Prenom === '')
            alert("Le prénom n'a pas été rempli");
        else if (Telephone === '')
            alert("Le numéro de téléphone n'a pas été rempli");
        else if (Email === '')
            alert("L'email n'a pas été rempli");
        else if (ChoosePw === '')
            alert("Le mot de passe n'a pas été rempli");
        else if (VerifyPW === '')
            alert("La vérification de mot de passe n'a pas été remplie");
        else
            EstRempli = true;

        return EstRempli;
    }

    //vérifie si les mots de passe sont les mêmes
    function MotDePassePareil(){
        let pareil = false;
        if (ChoosePw !== VerifyPW)
            alert("Les mots de passe ne concordent pas !");
        else
            pareil = true;

        return pareil;
    }

    //lorsque le formulaire est validé (au clic du bouton)
    const handleSubmit = async (e) =>{

        //empeche le rechargement de la page
        e.preventDefault();

        //active le chargement (spinner)
        setLoading(true);
        
        //check si les conditions sont remplies avant de faire un appel au backend
        if (EstRempli() && MotDePassePareil()){
            try {
                //fetch est une fonction javascript native qui permet d'envoyer une requête HTTP, ici une requete POST puisqu'on envoie des données
                //le headers contient le type de contenu
                //le body contient les données à envoyer
                const res = await fetch('http://localhost:5000/api/newuser_crea', {
                    method: 'POST',
                    headers: {
                    'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ 
                        nom : Nom,
                        prenom : Prenom,
                        telephone : Telephone,
                        email : Email,
                        motdepasse: ChoosePw
                    })
                });

                //Permet de décoder la réponse reçue envoyé par Flask via jsonify
                const data = await res.json();

                //en fonction de la réponse du backend Flask, si la connexion est réussi
                if (res.ok) {
                    alert(data.message);

                    //reviens sur la page précédente
                    navigate(-1);
                } else {
                    const status = res.status;
                    const message = data.message || 'Erreur serveur';
                    throw new Error(`Code ${status} : ${message}`);
                }
            } catch(err){
                console.error('Erreur coté frontend :', err);
                alert(`Erreur : ${err.message}`);
            } finally{
                //désactive le spinner
                setLoading(false);
            }
        }
        else{
            setLoading(false);
        }
        
    }



    //Permet d'afficher ou non le mot de passe avec les icones du champs input text password
    const[visible, setVisible] = useState(false);
    const toggleVisibility = () => setVisible((prev) => !prev);


    return (
        <div className="PageCreationProfil-root">
            <form onSubmit={handleSubmit} className="container_creationAccount">
            <img src={LogoAstoria} alt="Logo d'Astoria" className="logoAstoria" />
            <h1>Créer un compte utilisateur</h1>
                <div className="inputs">
        
                    <input type='text' id='nom' placeholder='Nom' onChange={(e) => setNom(e.target.value)}/>
                    <input type='text' id='prenom' placeholder='Prénom' onChange={(e) => setPrenom(e.target.value)}/>
                    <input type='tel' id='telephone' placeholder='Téléphone' onChange={(e) => setTelephone(e.target.value)}/>

                    <div className="inputs-icon">
                        <img src={IconUser} alt="User Icon" className="icon" />
                        <input type='email' id='username' placeholder='Email' onChange={(e) => setEmail(e.target.value)}/>
                    </div>
        
                    <div className="inputs-icon">
                        <img src={IconPW} alt="Password Icon" className="icon" />
                        <input type={visible ? 'text' : 'password'} id='password_1' placeholder='Choisir un mot de passe' onChange={(e) => setChoosePW(e.target.value)}/>
                        <img src={visible ? IconEyeOff : IconEyeShow} alt="Afficher le mot de passe" className="eye-icon" onClick={toggleVisibility}/>
                    </div>
                    <div className="inputs-icon">
                        <img src={IconPW} alt="Password Icon" className="icon" />
                        <input type={visible ? 'text' : 'password'} id='password_2' placeholder='Valider son mot de passe' onChange={(e) => setVerifyPW(e.target.value)}/>
                        <img src={visible ? IconEyeOff : IconEyeShow} alt="Afficher le mot de passe" className="eye-icon" onClick={toggleVisibility}/>
                    </div>
                </div>
                
                <div className="ButtonEvent">
                    <button type='submit'>Envoyer</button>
                </div> 
                {loading && (
                    <div className="loading-overlay">
                        <div className="spinner"></div>
                    </div>
                )} 
            </form>
        </div>
      );
}

export default Créer_Profil;