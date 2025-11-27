import { useEffect, useState, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

import '../../styles/Collaborateurs/Page_ModificationMotDePasse.css'

import IconEyeShow from '../../medias/img/eye_show.svg'
import IconEyeOff from '../../medias/img/eye_off.svg'

function Changer_MotDePasseCollaborateur(){

    //input text (champs web)
    const [IDCollaborateur, setIDCollaborateur] = useState('');
    const [Mail, setMail] = useState('');
    const [AncienMDP, setAncienMDP] = useState('');
    const [AncienMDPBase, setAncienMDPBase] = useState('');
    const [NouveauMDP, setNouveauMDP] = useState('');
    const [VerifNouveauMDP, setVerifNouveauMDP] = useState('');

    //récupère les paramètres dans l'url de la page qui contient l'id collaborateur
    const [searchParams] = useSearchParams();

    //permet le navigation entre les pages
    const navigate = useNavigate();

    //chargement après une action (spinner)
    const [loading, setLoading] = useState(false);

    //s'assure qu'une fonction n'est appelé qu'une seule fois
    const calledOnce = useRef(false);

    //récupère l'IDCollaborateur
    useEffect(() => {
        if (!calledOnce.current) {
            GetIDCollaborateur();
            calledOnce.current = true;
        }

    });


    //récup l'id collaborateur dans l'url
    const GetIDCollaborateur = () =>{
        const ID = searchParams.get('id');
        GetInfoCollaborateur(ID);
    };

    //fait un appel au backend Flask pour récupérer les infos du collaborateur avec un appel à la base avec l'ID récupéré dans l'URL
    const GetInfoCollaborateur = async (IDCollaborateur) =>{
        try {
            //fetch est une fonction javascript native qui permet d'envoyer une requête HTTP
            const res = await fetch('http://localhost:5000/api/menu', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ 
                    IDCollab : IDCollaborateur
                })
            });

            //Permet de décoder la réponse reçue envoyé par Flask via jsonify
            const data = await res.json();

            //en fonction de la réponse du backend Flask, si la connexion est réussi il renverra
            if (res.ok) {
                console.log(data.message);
                setIDCollaborateur(data.IDCollaborateur);
                setMail(data.email);
                setAncienMDPBase(data.motDePasse);
            } else {
                const status = res.status;
                const message = data.message || 'Erreur serveur';
                throw new Error(`Code ${status} : ${message}`);
            }
        } catch(err){
            console.error('Erreur coté frontend :', err);
            alert(`Erreur : ${err.message}`);
        }
    };

    //vérifie si tous les champs ont été remplis par l'utilisateur
    function EstRempli(){
        let EstRempli = false;
        if (Mail === '')
            alert("Le mail n'a pas été rempli");
        else if (AncienMDP === '')
            alert("L'ancien mot de passe n'a pas été rentré");
        else if (NouveauMDP === '')
            alert("Le nouveau mot de passe n'a pas été rentré");
        else if (VerifNouveauMDP === '')
            alert("La vérification de mot de passe n'a pas été remplie");
        
        else
            EstRempli = true;

        return EstRempli;
    }

    //vérifie si les mots de passe sont les mêmes
    function MotDePassePareil(){
        let pareil = false;
        if (NouveauMDP !== VerifNouveauMDP)
            alert("Les mots de passe ne concordent pas !");
        else
            pareil = true;

        return pareil;
    }

    //vérifie si l'ancien mot de passe récupéré du champs web correspond à celui enregistré dans la base
    function EstBonMotDePasse(){
        let pareil = false;
        if (AncienMDPBase !== AncienMDP)
            alert("L'ancien mot de passe est erroné !");
        else
            pareil = true;

        return pareil;
    }

    //Envoi du formulaire
    const handleSubmit = async (e) =>{
        //empeche le rechargment de la page
        e.preventDefault();

        //active le spinner de chargement
        setLoading(true);

        //vérifie si les conditions sont remplies
        if (EstRempli() && MotDePassePareil() && EstBonMotDePasse()){
            try {
                const res = await fetch('http://localhost:5000/api/collaborateur/modif_mdp', {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json' },
                    
                    //envoie l'IDCollaborateur et le nouveau mot de passe au backend
                    body: JSON.stringify({ 
                        id : IDCollaborateur,
                        nouveauMotDePasse : NouveauMDP
                    })
                    
                });

                //Permet de décoder la réponse reçue envoyé par Flask via jsonify
                const data = await res.json();

                //en fonction de la réponse du backend Flask, si la connexion est réussi
                if (res.ok) {
                    alert(data.message);

                    //désactive le spinner de chargement
                    setLoading(false);

                    //se redirige vers la page precédente (page menu)
                    navigate(-1);
                } else {
                    alert(data.error);
                    setLoading(false);
                }

            } catch (err) {
                console.error('Erreur côté frontend :', err);
            }
        }
        else{
            setLoading(false);
        }
        
    }

    //Permet d'afficher ou non le mot de passe avec les icones du champs input text password
    //pour le champs de l'ancien mot de passe
    const[visibleAncien, setVisibleAncien] = useState(false);
    const toggleVisibilityAncien = () => setVisibleAncien((prev) => !prev);

    //pour le champs du nouveau mot de passe
    const[visibleNouveau, setVisibleNouveau] = useState(false);
    const toggleVisibilityNouveau = () => setVisibleNouveau((prev) => !prev);

    //pour le champs de confirmation du mot de passe
    const[visibleVerif, setVisibleVerif] = useState(false);
    const toggleVisibilityVerif = () => setVisibleVerif((prev) => !prev);

    return (
        <div className="PageChangerMDP-root">
            <form onSubmit={handleSubmit} className="container">
            <h1>Changer son mot de passe utilisateur</h1>
                <div className="inputs">

                    <input type='email' id='email' placeholder='Email' value={Mail} readOnly/>

                    <div className="inputs-icon">
                        <input type={visibleAncien ? 'text' : 'password'} id='ancienMDP' placeholder='Ancien mot de passe' onChange={(e) => setAncienMDP(e.target.value)}/>
                        <img src={visibleAncien ? IconEyeOff : IconEyeShow} alt="Afficher le mot de passe" className="eye-icon" onClick={toggleVisibilityAncien}/>
                    </div>
                    <div className="inputs-icon">
                        <input type={visibleNouveau ? 'text' : 'password'} id='nouveauMDP' placeholder='Nouveau mot de passe' onChange={(e) => setNouveauMDP(e.target.value)}/>
                        <img src={visibleNouveau ? IconEyeOff : IconEyeShow} alt="Afficher le mot de passe" className="eye-icon" onClick={toggleVisibilityNouveau}/>
                    </div>
                    <div className="inputs-icon">
                        <input type={visibleVerif ? 'text' : 'password'} id='verifMDP' placeholder='Confirmation du nouveau mot de passe' onChange={(e) => setVerifNouveauMDP(e.target.value)}/>
                        <img src={visibleVerif ? IconEyeOff : IconEyeShow} alt="Afficher le mot de passe" className="eye-icon" onClick={toggleVisibilityVerif}/>
                    </div>                    

                </div>
                
                <div className="ButtonEvent">
                    <button type='submit'>Envoyer</button>
                </div> 
                
                {/*Affichage conditionnel*/}
                {loading && (
                    <div className="loading-overlay">
                        <div className="spinner"></div>
                    </div>
                )} 
            </form>
        </div>
      );
}

export default Changer_MotDePasseCollaborateur;