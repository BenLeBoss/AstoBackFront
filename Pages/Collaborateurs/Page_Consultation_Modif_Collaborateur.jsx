import { useEffect, useRef, useState } from 'react';
import { useNavigate , useSearchParams } from 'react-router-dom';

import { GetListe_Bureaux, GetListe_CodesFonction } from '../../Global/Listes/Listes_elements';

import '../../styles/Collaborateurs/Page_Consultation_Modif_Collaborateur.css';

function Consultation_Modification_collaborateur(){

    //format de formulaire
    const [initNom, setInitNom] = useState('');
    const [initPrenom, setInitPrenom] = useState('');
    const [initTelephone, setInitTelephone] = useState('');
    const [initEmail, setInitEmail] = useState('');
    const [initFonction, setInitFonction] = useState('');
    const [initEstParti, setInitEstParti] = useState(false);
    const [initbureauxID, setInitBureauxID] = useState('');
    const [initcodesFonctionID, setInitCodesFonctionID] = useState('');
    const [initniveauAcces, setInitNiveauAcces] = useState('');
    const [hasChanged, setHasChanged] = useState(false);

    //input text (champs web)
    const [Nom, setNom] = useState('');
    const [Prenom, setPrenom] = useState('');
    const [Telephone, setTelephone] = useState('');
    const [Email, setEmail] = useState('');
    const [Fonction, setFonction] = useState('');
    const [EstParti, setEstParti] = useState(false);

    //input list et stockage des IDs pour les éléments sélectionnés
    const [bureaux, setBureaux] = useState([]);
    const [bureauxID, setBureauxID] = useState('');
    const [codesFonction, setCodesFonction] = useState([]);
    const [codesFonctionID, setCodesFonctionID] = useState('');
    const [niveauAcces, setNiveauAcces] = useState('');

    //hook React, permet de naviguer vers une autre page
    const navigate = useNavigate();

    //chargement après une action
    const [loading, setLoading] = useState(false);
    
    //paramétrage des URLs
    const [searchParams] = useSearchParams();
    const [IDCollaborateur, setIDCollaborateur] = useState('');
    const [IDConsultation, setIDConsultation] = useState('');


    //Remplit les listes 
    useEffect(() => {
        //récupère les id collaborateurs et consultations
        GetInfoContext();

        //remplit la liste des bureaux/agences et les stockes dans la variable Bureaux
        async function fetchData_bureaux(){
            const tempData = await GetListe_Bureaux();

            const tempSort = tempData.sort((a, b) => {
                return a.Description.localeCompare(b.Description);
            });

            setBureaux(tempSort);
        }

        //remplit la liste des codes fonctions et les stocke dans la variable CodesFonction
        async function fetchData_codesFonction(){
            const tempData = await GetListe_CodesFonction();

            const tempSort = tempData.sort((a, b) => {
                return a.Code.localeCompare(b.Code);
            });

            setCodesFonction(tempSort);
        }

        fetchData_bureaux();
        fetchData_codesFonction();
    },[]);

    //gère si il y a eu un changement dans le formulairen (fonctionne come s'il y avait un listener sur chacun des inputs)
    useEffect(() =>{
        const didItChanged = 
            Nom !== initNom ||
            Prenom !== initPrenom ||
            Telephone !== initTelephone ||
            Email !== initEmail ||
            Fonction !== initFonction ||
            niveauAcces !== initniveauAcces ||
            EstParti !== initEstParti ||
            bureauxID !== initbureauxID ||
            codesFonctionID !== initcodesFonctionID;
        
        setHasChanged(didItChanged);
        if (didItChanged)
            console.log("Changement détecté");
        else
            console.log("Aucun changement détecté");

    }, [Nom, Prenom, Telephone, Email, Fonction, niveauAcces, EstParti, bureauxID, codesFonctionID]);


    //récup l'id collaborateur dans l'url
    const GetInfoContext = () =>{
        const IDCollab = searchParams.get('IDCollaborateur');
        setIDCollaborateur(IDCollab);
        const IDConsult = searchParams.get('IDConsultation');
        setIDConsultation(IDConsult);

        GetInfoCollaborateur(IDConsult);
    };

    //fait un appel au backend Flask pour récupérer les infos du collaborateur avec un appel à la base avec l'ID récupéré dans l'URL
    const GetInfoCollaborateur = async (IDCollaborateur) =>{
        try {
            setLoading(true);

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

                //formulaire de données initiales
                setInitNom(data.nom);
                setInitPrenom(data.prenom);
                setInitTelephone(data.telephone);
                setInitEmail(data.email);
                setInitFonction(data.fonctiondescription);
                setInitBureauxID(data.idagence);
                setInitNiveauAcces(data.statut);
                setInitCodesFonctionID(data.idcodefonction);
                setInitEstParti(data.estparti);

                //données de base
                setNom(data.nom);
                setPrenom(data.prenom);
                setTelephone(data.telephone);
                setEmail(data.email);
                setFonction(data.fonctiondescription);
                setBureauxID(data.idagence);
                setNiveauAcces(data.statut);
                setCodesFonctionID(data.idcodefonction);
                setEstParti(data.estparti);

            } else {
                const status = res.status;
                const message = data.message || 'Erreur serveur';
                throw new Error(`Code ${status} : ${message}`);
            }
        } catch(err){
            console.error('Erreur coté frontend :', err);
            alert(`Erreur : ${err.message}`);
        } finally{
            setLoading(false);
        }
    };


    //vérifie si tous les champs ont été remplis par l'utilisateur
    function EstRempli(){
        let EstRempli = false;
        if (Nom === '')
            alert("Le nom n'a pas été rempli");
        else if (Prenom === '')
            alert("Le prénom n'a pas été rempli");
        else if (Email === '')
            alert("L'email n'a pas été rempli");
        else if (Fonction === '')
            alert("La fonction n'a pas été remplie");
        else if (codesFonctionID === '')
            alert("Le code fonction n'a pas été rempli");
        else if (niveauAcces === '')
            alert("Le niveau d'accès n'a pas été rempli");
        else if (bureauxID === '')
            alert("Le bureau/agence n'a pas été rempli");
        
        else
            EstRempli = true;

        return EstRempli;
    }

    //Au changement d'un élément selectionné dans une liste
    const handleChange = (e, elt) => {
        switch(elt){

            //lorsqu'un élément est séléctionné dans la liste des bureaux
            case 'Bureaux':
                setBureauxID(e.target.value);
                console.log("dans bureaux, avec l'ID : " + e.target.value + " ,et la valeur : " + e.target.options[e.target.selectedIndex].text);
                break;

            //lorsqu'un élément est séléctionné dans la liste des codes fonction
            case 'CodeFonction':
                setCodesFonctionID(e.target.value);
                console.log("dans code fonction, avec l'ID : " + e.target.value + " ,et la valeur : " + e.target.options[e.target.selectedIndex].text);
                break;

            //lorsqu'un élément est séléctionné dans la liste des niveaux d'accès
            case 'NiveauAcces':
                setNiveauAcces(e.target.value);
                console.log("dans niveau accès, avec l'ID : " + e.target.value + " ,et la valeur : " + e.target.options[e.target.selectedIndex].text);
                break;

            //par défaut
            default:
                console.log(1);
                break;
        }        
    }


    //Envoi du formulaire
    const handleSubmit = async (e) =>{
        //empêche le rechargement de la page
        e.preventDefault();

        //condition avant envoie de la requete au backend et l'appel à la base
        if (EstRempli() && hasChanged){
            try {
                setLoading(true);
                const res = await fetch('http://localhost:5000/api/collaborateur/modif', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ 
                        idcollaborateur_modif : IDConsultation,
                        nom : Nom,
                        prenom : Prenom,
                        telephone : Telephone,
                        email : Email,
                        fonction : Fonction,
                        IDcodefonction : codesFonctionID,
                        niveauacces : niveauAcces,
                        IDbureau : bureauxID,
                        estparti: EstParti
                    })
                        
                });

                //Permet de décoder la réponse reçue envoyé par Flask via jsonify
                const data = await res.json();

                //en fonction de la réponse du backend Flask, si la connexion est réussi
                if (res.ok) {
                    alert(data.message);
                    window.location.reload();
                } else {
                    const status = res.status;
                    const message = data.message || 'Erreur serveur';
                    throw new Error(`Code ${status} : ${message}`);
                }
            } catch(err){
                console.error('Erreur coté frontend :', err);
                alert(`Erreur : ${err.message}`);
            } finally{
                setLoading(false);
            }
        }
    }


    return (
        <div className="PageConsultModifCollaborateur-root">
            <form onSubmit={handleSubmit} className="conteneur-consult">
            <h1>Consultation/Modification</h1>
                <div className="inputs">
        
                    <input value={Nom} type='text' id='nom' placeholder='NOM' onChange={(e) => setNom(e.target.value)}/>
                    <input value={Prenom} type='text' id='prenom' placeholder='Prénom' onChange={(e) => setPrenom(e.target.value)}/>
                    <input value={Telephone} type='tel' id='telephone' placeholder='Téléphone' onChange={(e) => setTelephone(e.target.value)}/>
                    <input value={Email} type='email' id='mail' placeholder='Email' onChange={(e) => setEmail(e.target.value)}/>
                    <input value={Fonction} type='text' id='fonction' placeholder='Fonction' onChange={(e) => setFonction(e.target.value)}/>

                    <select value={codesFonctionID} name="codesfonction" onChange={(e) => handleChange(e, 'CodeFonction')} className='ListeElements'>
                        <option value="">-- Sélectionner un code fonction --</option>
                        {codesFonction.map((code) => (
                            <option key={code.ID} value={code.ID}> {code.Code} ({code.Description}) </option>
                        ))}
                    </select>

                    <select value={niveauAcces} name="niveau-acces" onChange={(e) => handleChange(e, 'NiveauAcces')} className='ListeElements'>
                        <option value="">-- Sélectionner un niveau d'accès --</option>
                        <option value="ACCES TABLEAU">Accès tableau</option>
                        <option value="ADMINISTRATEUR">Administrateur</option>
                        <option value="FORMATEUR">Formateur</option>
                        <option value="UTILISATEUR">Utilisateur</option> 
                    </select>

                    <select value={bureauxID} name="bureau" onChange={(e) => handleChange(e, 'Bureaux')} className='ListeElements'>
                        <option value="">-- Sélectionner un bureau --</option>
                        {bureaux.map((bureau) => (
                            <option key={bureau.ID} value={bureau.ID}> {bureau.Description} </option>
                        ))}
                    </select>

                    <div className="conteneur-checkbox">
                        <input checked={EstParti} type="checkbox" className="checkbox-parti" name="EstParti" onChange={(e) => setEstParti(e.target.checked)}/>
                        <label htmlFor="EstParti">A quitté l'entreprise</label>
                    </div>

                </div>
                
                <div className="ButtonEvent">
                    <button type='submit'>Modifier</button>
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

export default Consultation_Modification_collaborateur;