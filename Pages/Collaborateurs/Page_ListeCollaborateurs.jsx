import { useEffect, useState, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

import '../../styles/Collaborateurs/Page_ListeCollaborateurs.css'
import ListeElement from './ListeElements'
import { GetListe_Bureaux, GetListe_CodesFonction } from '../../Global/Listes/Listes_elements';
import ConfirmationPopup from '../../Global/Popups/src/Popup_confirmation';

import IconTrashCan from '../../medias/img/collaborateurs/trash-can.svg?react'
import IconMagnifyingGlass from '../../medias/img/gel/magnifying-glass.svg?react'
import IconRotate from '../../medias/img/rotate.svg?react'


function Liste_Collaborateurs(){

    const [Collaborateurs, setCollaborateurs] = useState([]);

    //input list et stockage des IDs pour les éléments sélectionnés
    const [recherche, setRecherche] = useState('');
    const [bureaux, setBureaux] = useState([]);
    const [bureauxID, setBureauxID] = useState('');
    const [bureauxSelected, setBureauxSelected] = useState('');
    const [codesFonction, setCodesFonction] = useState([]);
    const [codesFonctionID, setCodesFonctionID] = useState('');
    const [codesFonctionSelected, setCodesFonctionSelected] = useState('');

    const [SelectedIDTable, setSelectedIDTable] = useState('');

    //pour calculer le nombre de lignes du tableau
    const tableRef = useRef(null);
    const [nombreLignes, setNombreLignes] = useState(0);

    //permet le navigation entre les pages
    const navigate = useNavigate();

    //chargement après une action (spinner)
    const [loading, setLoading] = useState(false);

    //variable pour la popup de confirmation
    const [isPopupOpen, setIsPopupOpen] = useState(false);

    //paramétrage des URLs
    const [searchParams] = useSearchParams();
    const [IDCollaborateur, setIDCollaborateur] = useState('');
    const [IDConsultation, setIDConsultation] = useState('');

    //appel à la base à l'ouverture de la page
    useEffect(() => {
        //récupère l'ID courant du collaborateur connecté
        const ID = searchParams.get('id');
        setIDCollaborateur(ID);

        //récupère tous les collaborateurs
        loadData();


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

    }, []);


    //chargement du nombre des lignes du tableau
    useEffect(() => {
        calculerNombreLignes();
    }, [Collaborateurs]);

    //charge la page à l'ouverture de la page
    const loadData = async() => {
        setLoading(true);
        setNombreLignes(0);
        try{
            const res = await fetch('http://localhost:5000/api/collaborateur/liste', {
                method: 'GET',
                headers: { 'Content-Type': 'application/json' }
            });

            const data = await res.json();
        
            if (res.ok) {
                setCollaborateurs(data);
                calculerNombreLignes();
            }
            else {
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

    //résultat d'une recherche
    const toggleResearch = async (IDBureau, IDCodeFonction) =>{
        
        try{
            
                setNombreLignes(0);
                setLoading(true);
                const payload = { recherche };

                if (IDBureau) {
                    payload.idagence = IDBureau;
                }

                if (IDCodeFonction) {
                    payload.idcodefonction = IDCodeFonction;
                }                

                const res = await fetch('http://localhost:5000/api/collaborateur/liste/recherche', {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json' },
                    
                    //envoie l'IDCollaborateur et le nouveau mot de passe au backend
                    body: JSON.stringify(payload)
                });

                const data = await res.json();
            
                if (res.ok) {
                    setCollaborateurs(data);
                    calculerNombreLignes();
                }
                else {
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


    //résultat d'une sélection d'un élément dans une liste
    const toggleResearchList = async (IDBureau, IDCode) =>{
        setLoading(true);
        try{
            setNombreLignes(0);
            const payload = { };

            if (IDBureau) {
                payload.idagence = IDBureau;
            }

            if (IDCode) {
                payload.idcodefonction = IDCode;
            }                

            if(Object.keys(payload).length !== 0){
                const res = await fetch('http://localhost:5000/api/collaborateur/liste/recherche_elementliste', {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json' },
                        
                    //envoie l'IDCollaborateur et le nouveau mot de passe au backend
                    body: JSON.stringify(payload)
                });

                const data = await res.json();
                
                if (res.ok) {
                    setCollaborateurs(data);
                    calculerNombreLignes();
                }
                else {
                    const status = res.status;
                    const message = data.message || 'Erreur serveur';
                    throw new Error(`Code ${status} : ${message}`);
                }
            }
        } catch(err){
            console.error('Erreur coté frontend :', err);
            alert(`Erreur : ${err.message}`);
        } finally{
            setLoading(false);
        }
    }

    //clic sur le bouton réinitialiser de la page
    const toggleReset = () =>{
        setRecherche('');
        setBureauxSelected('');
        setCodesFonctionSelected('');
        loadData();
    }

    //Au changement d'un élément selectionné dans une liste
    const handleChange = (e, elt) => {
        const value = e.target.value
        
        switch(elt){

            //lorsqu'un élément est séléctionné dans la liste des bureaux
            case 'Bureaux':
                setBureauxID(value);
                setBureauxSelected(value);
                console.log("dans bureaux, avec l'ID : " + value + " ,et la valeur : " + e.target.options[e.target.selectedIndex].text);
                if (recherche){
                    toggleResearch(value, codesFonctionSelected);
                }
                else{
                    toggleResearchList(value, codesFonctionSelected);
                }
                
                break;

            //lorsqu'un élément est séléctionné dans la liste des codes fonction
            case 'CodeFonction':
                setCodesFonctionID(value);
                setCodesFonctionSelected(value);
                console.log("dans code fonction, avec l'ID : " + value + " ,et la valeur : " + e.target.options[e.target.selectedIndex].text);
                if (recherche){
                    toggleResearch(bureauxSelected, value);
                }
                else{
                    toggleResearchList(bureauxSelected, value);
                }
                break;

            //par défaut
            default:
                console.log(1);
                break;
        }        
    }


    //suppression d'un élément de la liste
    const toggleDelete = async (IDCollaborateurSuppression) => {
        setLoading(true);
        try{
            setNombreLignes(0);
            const res = await fetch('http://localhost:5000/api/collaborateur/liste/suppression', {
                method: 'POST',
                headers: {'Content-Type': 'application/json' },
                        
                //envoie l'IDCollaborateur et le nouveau mot de passe au backend
                body: JSON.stringify({ 
                    IDCollaborateurSuppression : IDCollaborateurSuppression
                })
            });

            const data = await res.json();
                
            if (res.ok) {
                calculerNombreLignes();
                toggleResearch(bureauxSelected, codesFonctionSelected);
            }
            else {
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

    //gère l'ouverture de la popup
    const handleOpeningPopup = (bool, id) =>{
        if (bool){
            //ouvre la popup en mettant a true
            setIsPopupOpen(bool);
            setSelectedIDTable(id);
            console.log("ID Collab : " + id);
        }
    }

    //clic sur l'icone trashcan sur une des lignes du tableau
    const handleClicDelete = (id, userConfirmed) =>{
        setIsPopupOpen(false);

        if (userConfirmed) {
            toggleDelete(id);
            toggleResearch(bureauxSelected, codesFonctionSelected);
            console.log("Oui, je suis sûr, IDCollab : " + id + ", Bureaux id : " + bureauxSelected);
        } 
        else {
            console.log("Non, je ne suis pas sûr");
        }
    }

    //clic sur le nom d'une personne sur une des lignes du tableau
    const handleClickDescription = (idLigne) =>{
        console.log(idLigne);
        setIDConsultation(idLigne);
        const param1 = new URLSearchParams({IDCollaborateur : IDCollaborateur});
        const param2 = new URLSearchParams({IDConsultation : idLigne});
        navigate(`/collaborateur/liste/consultation?${param1.toString()}&${param2.toString()}`);
    }

    //affiche le nombre de ligne dans label
    const calculerNombreLignes = () => {
        if (tableRef.current) {
            const lignes = tableRef.current.querySelectorAll('tbody tr').length;
            setNombreLignes(lignes);
            console.log("Nombre de lignes :", lignes);
        }
    };

    return(
        <div className="Page_ListeCollaborateur-root">
            <div className="header">
                <h1 className="header-titre">Liste des collaborateurs</h1>
                <div className="inputs">
                    <div className="conteneur-recherche">
                        <IconMagnifyingGlass alt="Rechercher un nom/prénom" className="icon-search" onClick={() => toggleResearch(bureauxSelected, codesFonctionSelected)}/>
                        <input onKeyDown={(e) => { if (e.key === "Enter") toggleResearch(bureauxSelected, codesFonctionSelected); }} type="text" value={recherche} className="recherche-nom" placeholder='Rechercher' onChange={(e) => setRecherche(e.target.value)}/>
                    </div>
                    <select name="bureau" value={bureauxSelected} onChange={(e) => handleChange(e, 'Bureaux')} className='liste-elements'>
                        <option key="0" value="">-- Sélectionner un bureau --</option>
                        {bureaux.map((bureau) => (
                            <option key={bureau.ID} value={bureau.ID}> {bureau.Description} </option>
                        ))}
                    </select>

                    <select name="codesfonction" value={codesFonctionSelected} onChange={(e) => handleChange(e, 'CodeFonction')} className='liste-elements'>
                        <option key="0" value="">-- Sélectionner un code fonction --</option>
                        {codesFonction.map((code) => (
                            <option key={code.ID} value={code.ID}> {code.Code} ({code.Description}) </option>
                        ))}
                    </select>

                    <div className="conteneur-reset">
                        <IconRotate alt="Réinitialiser" className="icon-reset" onClick={toggleReset}/>
                    </div>
                </div>
                <div className="conteneur-nblignes">
                    <label className="label-nbLignes">{nombreLignes || "0"} ligne(s)</label>
                </div>
            </div>
            <div className="main">
                <table ref={tableRef} className="main-table-data">
                    <thead>
                        <tr>
                            <th scope="col" className="table-col-Numero">Numero</th>
                            <th scope="col" className="table-col-Description">Description</th>
                            <th scope="col" className="table-col-Fonction">Fonction</th>
                            <th scope="col" className="table-col-Agence">Agence</th>
                            <th scope="col" className="table-col-Niveau">Niveau</th>
                            <th scope="col" className="table-col-Icone"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {Collaborateurs.map((collab, index) => (
                            <ListeElement 
                                key={collab.ID} 
                                Numero={index+1} 
                                Description={collab.Description}
                                EvenementClicDescription={() => handleClickDescription(collab.ID)} 
                                Niveau={collab.Niveau} 
                                Fonction={collab.FonctionDescription} 
                                Agence={collab.DescriptionAgence} 
                                Icone={IconTrashCan}
                                EvenementClicBoutonDelete={() => handleOpeningPopup(true, collab.ID)} />
                        ))}
                    </tbody>
                </table>
                <ConfirmationPopup
                    isOpen={isPopupOpen}
                    message="Êtes-vous sûr de vouloir supprimer ce collaborateur ?"
                    onConfirm={(userconfirmed) => handleClicDelete(SelectedIDTable, userconfirmed)}
                    onCancel={() => setIsPopupOpen(false)}
                />
            </div>
            
            {loading && (
                    <div className="loading-overlay">
                        <div className="spinner"></div>
                    </div>
            )} 
        </div>
    );
}
export default Liste_Collaborateurs;