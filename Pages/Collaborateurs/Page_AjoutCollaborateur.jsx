import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { GetListe_Bureaux, GetListe_CodesFonction } from '../../Global/Listes/Listes_elements';

import '../../styles/Collaborateurs/Page_AjoutCollaborateur.css';

function Ajouter_collaborateur(){

    //input text (champs web)
    const [Nom, setNom] = useState('');
    const [Prenom, setPrenom] = useState('');
    const [Telephone, setTelephone] = useState('');
    const [Email, setEmail] = useState('');
    const [Fonction, setFonction] = useState('');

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
    

    //Remplit les listes 
    useEffect(() => {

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

        //chargement après une action (spinner)
        setLoading(true);

        //condition avant envoie de la requete au backend et l'appel à la base
        if (EstRempli()){
            console.log("Est rempli, Nom : " + Nom + ", Prénom : " + Prenom + ", Email : " + Email + ", tel : " + Telephone + ", Fonction : " + Fonction);
            console.log("IDCodeFonction " + codesFonctionID + ", Niveau d'accès : " + niveauAcces + ", IDBureau : " + bureauxID);
            try {
                const res = await fetch('http://localhost:5000/api/collaborateur/ajout', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ 
                        nom : Nom,
                        prenom : Prenom,
                        telephone : Telephone,
                        email : Email,
                        fonction : Fonction,
                        IDcodefonction : codesFonctionID,
                        niveauacces : niveauAcces,
                        IDbureau : bureauxID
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
        else{
            setLoading(false);
        }
        
    }


    return (
        <div className="PageAjoutCollaborateur-root">
            <form onSubmit={handleSubmit} className="container_Add">
            <h1>Créer un nouvel utilisateur</h1>
                <div className="inputs">
        
                    <input type='text' id='nom' placeholder='NOM' onChange={(e) => setNom(e.target.value)}/>
                    <input type='text' id='prenom' placeholder='Prénom' onChange={(e) => setPrenom(e.target.value)}/>
                    <input type='tel' id='telephone' placeholder='Téléphone' onChange={(e) => setTelephone(e.target.value)}/>
                    <input type='email' id='mail' placeholder='Email' onChange={(e) => setEmail(e.target.value)}/>
                    <input type='text' id='fonction' placeholder='Fonction' onChange={(e) => setFonction(e.target.value)}/>

                    <select id="codesfonction" name="codesfonction" onChange={(e) => handleChange(e, 'CodeFonction')} className='ListeElements'>
                        <option value="">-- Sélectionner un code fonction --</option>
                        {codesFonction.map((code) => (
                            <option key={code.ID} value={code.ID}> {code.Code} ({code.Description}) </option>
                        ))}
                    </select>

                    <select id="niveau-acces" name="niveau-acces" onChange={(e) => handleChange(e, 'NiveauAcces')} className='ListeElements'>
                        <option value="">-- Sélectionner un niveau d'accès --</option>
                        <option value="ACCES TABLEAU">Accès tableau</option>
                        <option value="ADMINISTRATEUR">Administrateur</option>
                        <option value="FORMATEUR">Formateur</option>
                        <option value="UTILISATEUR">Utilisateur</option> 
                    </select>

                    <select id="bureau" name="bureau" onChange={(e) => handleChange(e, 'Bureaux')} className='ListeElements'>
                        <option value="">-- Sélectionner un bureau --</option>
                        {bureaux.map((bureau) => (
                            <option key={bureau.ID} value={bureau.ID}> {bureau.Description} </option>
                        ))}
                    </select>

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

export default Ajouter_collaborateur;