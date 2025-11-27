import { useEffect, useState, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

import '../../styles/Formations/Page_ListesDeroulantes.css';
import Items_ListeDeroulante from './Items_ListesDeroulantes';
import HandleElements from '../../Global/Popups/src/Popup_Formation_ListeDeroulante';
import ConfirmationPopup from '../../Global/Popups/src/Popup_confirmation';

import IconPlus from '../../medias/img/formations/plus.svg?react';
import IconPen from '../../medias/img/pen.svg?react';
import IconTrashCan from '../../medias/img/collaborateurs/trash-can.svg?react';
import IconClose from '../../medias/img/xmark.svg?react';



function Listes_Deroulantes(){

    //infos formations main
    const [Categorie, setCategorie] = useState('');
    const [Themes, setThemes] = useState([]);

    //paramétrage des URLs
    const [searchParams] = useSearchParams();
    const [IDCollaborateur, setIDCollaborateur] = useState('');

    //bouton add
    const [isDisabled, setIsDisabled] = useState(true);

    //variable pour la popup d'ajout/modif (HandleElements) pour gérer l'ouverture de la popup, ainsi que les données des champs input text
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [PopupTheme, setPopupTheme] = useState('');
    const [PopupSousTheme1, setPopupSousTheme1] = useState('');
    const [PopupSousTheme2, setPopupSousTheme2] = useState('');
    const [BoolPopupModify, setBoolPopupModify] = useState(false);

    //variable pour la popup de confirmation (ConfirmationPopup) pour gérer l'ouvertire de la popup
    const [isPopupConfirmOpen, setIsPopupConfirmOpen] = useState(false);
    const [SelectedIDTheme, setSelectedIDTheme] = useState('');


    //chargement après une action (spinner)
    const [loading, setLoading] = useState(false);


    //au chargement de la page
    useEffect(() => {
            //récupère l'ID courant du collaborateur connecté
            const ID = searchParams.get('id');
            setIDCollaborateur(ID);

        }, []);
        
    
    //fonction appelé à la sélection d'une liste, et après un ajout, une modification ou une suppression d'élément ajouté à une liste
    //charge les données des listes déroulantes sélectionnées sur le web
    const loadDataList = async(eventListValue) =>{

        setLoading(true);
        const eltSelectionne = typeof eventListValue === 'object' && eventListValue?.target 
            ? eventListValue.target.value
            : Categorie;

        if (eltSelectionne !== 'null'){
            try{
                const res = await fetch('http://localhost:5000/api/formation/listes_deroulantes', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        categorie_recu : eltSelectionne
                    })
                });

                const data = await res.json();
            
                if (res.ok) {
                    setThemes(data);
                    setCategorie(eltSelectionne);
                    setIsDisabled(false);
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

        //si l'élément selectionné dans la liste des types de formation correspond à la valeur de base, on reset la page et les visuels
        //'Choisir la catégorie'  
        else if (eltSelectionne === 'null'){
            setThemes([]);
            setIsDisabled(true);
            setLoading(false);
        }
    }


    //appelé à l'enregistrement d'un élément pour l'ajouter à la liste correspondante 
    //l'appel de cette  fonction se fait depuis la popup HandleElements avec les inputs text, au clic sur le bouton enregistrer sur l'attribut onSave
    const toggleAddSave = async() =>{
        if (EstRempli()){
            try{
                const res = await fetch('http://localhost:5000/api/formation/listes_deroulantes/ajout', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        categorie : Categorie,
                        theme : PopupTheme,
                        soustheme1 : PopupSousTheme1,
                        soustheme2 : PopupSousTheme2
                    })
                });

                const data = await res.json();
            
                if (res.ok) {
                    setIsPopupOpen(false);

                    //recharge les éléments
                    loadDataList();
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
    }

    //suppression d'un élément de la liste
    //l'appel de cette fonction se fait depuis le clic sur le bouton delete (trashcan)
    const toggleDelete = async (IDThemeLigne) => {
        try{
            setLoading(true);
            const res = await fetch('http://localhost:5000/api/formation/listes_deroulantes/suppression', {
                method: 'POST',
                headers: {'Content-Type': 'application/json' },
                        
                body: JSON.stringify({ 
                    IDTheme : IDThemeLigne
                })
            });

            const data = await res.json();
                
            if (res.ok) {
                //recharge les éléments
                loadDataList();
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

    //modification d'un élément de la liste 
    //l'appel de cette  fonction se fait depuis la popup HandleElements avec les inputs text, au clic sur le bouton enregistrer sur l'attribut onSave
    const toggleModify = async(IDThemeLigne) =>{

        if (EstRempli()){
            setLoading(true);
            try{
                const res = await fetch('http://localhost:5000/api/formation/listes_deroulantes/modification', {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json' },
                            
                    body: JSON.stringify({ 
                        idtheme : IDThemeLigne,
                        theme : PopupTheme,
                        soustheme1 : PopupSousTheme1,
                        soustheme2 : PopupSousTheme2
                    })
                });

                const data = await res.json();
                    
                if (res.ok) {
                    setIsPopupOpen(false);
                    setBoolPopupModify(false);
                    loadDataList();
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
    }


    //vérification des champs sur la popup HandleElements à l'ajout ou la modification de données 
    //l'appel se fait dans toggleAddSave et toggleModify
    function EstRempli(){
        let EstRempli = false;
        if (PopupTheme === '')
            alert("Le thème n'a pas été rempli");
        else if ((PopupSousTheme1 === '') && (PopupSousTheme2 !== ''))
            alert("Le sous thème 1 n'a pas été rempli");
        else
            EstRempli = true;

        return EstRempli;
    }


    //ouvre la popup HandleElements, et réinitialise les champs input (se fait à l'ouverture de la popup pour garder le contexte de la popup même fermé)
    //l'appel se fait sur l'icone IconPlus dans le header de la page
    const handlePopup_NewElements = () =>{
        setIsPopupOpen(true);
        setPopupTheme('');
        setPopupSousTheme1('');
        setPopupSousTheme2('');
    }


    //ouvre la popup HandleElements, et initialise les champs input avec les données concernées
    //l'appel se fait à partir de l'icone de modification IconPen dans le composant Items_ListeDeroulante
    const handlePopup_ModifyElements = (bool, id, Theme, SousTheme1, SousTheme2) =>{
        if (bool){
            setIsPopupOpen(true);
            setPopupTheme(Theme);
            setPopupSousTheme1(SousTheme1);
            setPopupSousTheme2(SousTheme2);
            setSelectedIDTheme(id);
            setBoolPopupModify(true);
        }
    }


    //gère l'ouverture de la popup de confirmation qui s'ouvre à la suppression d'un élément
     //l'appel se fait à partir de l'icone de suppression IconTrashCan dans le composant Items_ListeDeroulante
    const handleOpeningPopupConfirm = (bool, id) =>{
        if (bool){
            //ouvre la popup en mettant a true
            setIsPopupConfirmOpen(bool);
            setSelectedIDTheme(id);
        }
    }

    //gère la suppression des données après avoir été validé dans la popup de confirmation 
    //l'appel se fait à partir de la popup de confirmation en cliquant sur 'oui' dans l'attribut onConfirm
    const handleClicDelete = (id, userConfirmed) =>{
        setIsPopupConfirmOpen(false);

        if (userConfirmed) {
            toggleDelete(id);
            loadDataList();
        }
    }

    
    return(
        <div className='Page_ListesDeroulantes-root'>
            <div className='header'>
                <div className='header-titre'>
                    <h1>Paramétrage des listes déroulantes</h1>
                </div>
                <div className='header-souspartie'>
                        <select name="listes_deroulantes" className='liste-deroulante-elt' onChange={(e) => loadDataList(e)}>
                            <option value="null">Choisir la catégorie</option>
                            <option value="Integration">Intégration</option>
                            <option value="Conformite">Conformité</option>
                            <option value="Gestion">Gestion</option>
                            <option value="Fiscalite">Fiscalité</option> 
                            <option value="Commerciale">Commerciale</option> 
                            <option value="Data_o2s">Data O2S</option> 
                            <option value="Partenaire">Partenaire</option> 
                            <option value="Cif">CIF</option> 
                            <option value="Immobilier">Immobilier</option> 
                        </select>
                        <IconPlus onClick={handlePopup_NewElements} className={`icon-add ${isDisabled ? 'disabled' : ''}`}/>
                </div>
            </div>
            <div className='main'>
                <div className='data-listes'>
                    {Array.isArray(Themes) && Themes.map((Elt, index) =>(
                        <Items_ListeDeroulante
                            key={Elt.ID}
                            Index={index+1}
                            Theme={Elt.Theme}
                            SousTheme1={Elt.SousTheme1}
                            SousTheme2={Elt.SousTheme2}
                            IconModify={IconPen}
                            EvenementClicBoutonModify={() =>handlePopup_ModifyElements(true, Elt.ID, Elt.Theme, Elt.SousTheme1, Elt.SousTheme2)}
                            IconTrashCan={IconTrashCan}
                            EvenementClicBoutonDelete={() => handleOpeningPopupConfirm(true, Elt.ID)}/>
                    ))}
                </div>
            </div>
            
            <HandleElements
                    isOpen={isPopupOpen}
                    IconClose={IconClose}
                    message={"Ajouter un élément dans la liste " + Categorie}
                    ValueTheme={PopupTheme}
                    ValueSousThemes1={PopupSousTheme1}
                    ValueSousThemes2={PopupSousTheme2}
                    onChangeTheme={(e) => setPopupTheme(e.target.value)}
                    onChangeSousTheme1={(e) => setPopupSousTheme1(e.target.value)}
                    onChangeSousTheme2={(e) => setPopupSousTheme2(e.target.value)}
                    onSave={() => BoolPopupModify ? toggleModify(SelectedIDTheme) : toggleAddSave()}
                    onCancel={() => setIsPopupOpen(false)}
                />

            <ConfirmationPopup
                    isOpen={isPopupConfirmOpen}
                    message="Êtes-vous sûr de vouloir supprimer ce thème ?"
                    onConfirm={(userconfirmed) => handleClicDelete(SelectedIDTheme, userconfirmed)}
                    onCancel={() => setIsPopupOpen(false)}
                />

            {loading && (
                    <div className="loading-overlay">
                        <div className="spinner"></div>
                    </div>
            )}
        </div>
        
    );
}
export default Listes_Deroulantes;