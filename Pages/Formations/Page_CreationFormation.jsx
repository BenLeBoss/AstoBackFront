import { useEffect, useState, useRef , Fragment} from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

import { GetListe_Bureaux, GetListe_CodesFonction, GetListe_FormateursInternes, GetListe_FormateursExternes } from '../../Global/Listes/Listes_elements';
import ProgressBar from './Item_BarreProgression';
import Rendu1 from './Item_CreationFormation_Rendu1';
import Rendu2 from './Item_CreationFormation_Rendu2';
import Rendu3 from './Item_CreationFormation_Rendu3';
import Rendu4 from './Item_CreationFormation_Rendu4';
import '../../styles/Formations/Page_CreationFormation.css'
import ConfirmationPopup from '../../Global/Popups/src/Popup_confirmation';



function Creation_Formation(){

    
    //paramétrage des URLs
    const [searchParams] = useSearchParams();
    const [IDCollaborateur, setIDCollaborateur] = useState('');

    //permet le navigation entre les pages
    const navigate = useNavigate();

    //chargement après une action (spinner)
    const [loading, setLoading] = useState(false);

    //popup de confirmation d'envoie de convocations
    const [isPopupConfirmOpen, setIsPopupConfirmOpen] = useState(false);


    //structure (objet d'état) servant à gérer la validité et le remplissage des champs web
    const [ChampsRemplis_Rendu1, setChampsRemplis_Rendu1] = useState({
        categorie: false,
        theme: false,
        annee: false,
        heure: false, 
        minute: false,
        duree_heure: false,
        duree_minute: false
    });

    const [ChampsRemplis_Rendu2, setChampsRemplis_Rendu2] = useState({
        formateur: false,
        formateurOccasionnel: false,
        enLigne: false,
        enPresentiel: false,
        mixte: false
    });


    const [ChampsRemplis_Rendu3, setChampsRemplis_Rendu3] = useState({
        container_checkboxes: false
    });

    const [ChampsRemplis_Rendu4, setChampsRemplis_Rendu4] = useState({
        tab_checkboxes: false
    });

    //-----------------------------RENDU 1-----------------------------
    const [Categorie, setCategorie] = useState("null");
    const CategorieList = [
        "Integration", 
        "Conformite", 
        "Gestion", 
        "Fiscalite", 
        "Commerciale", 
        "Data_o2s", 
        "Partenaire", 
        "Cif", 
        "Immobilier"
    ];


    const [isThemeDisabled, setIsThemeDisabled] = useState(true);                   //si aucune catégorie n'a été sélectionnée, le thème est par défaut à 'disabled'
    const [Theme, setTheme] = useState([]);                                         //tableau des themes initialisé dans le load data (en lien avec la catégorie)
    const [ThemeSelectionne, setThemeSelectionne] = useState('null');               //garde en mémoire l'élément sélectionné dans la liste des thèmes
    const [ThemeID, setThemeID] = useState('');                                     //garde en mémoire l'ID de l'élément sélectionné dans la liste web

    const [Annee, setAnnee] = useState('');
    const [Heure, setHeure] = useState('');
    const [Minute, setMinute] = useState('');
    const [DureeHeure, setDureeHeure] = useState('');
    const [DureeMinute, setDureeMinute] = useState('');
    const [EstObligatoire, setEstObligatoire] = useState(false);

    //sélection du mois, implémentation des listes jours et mois 
    const [Jour, setJour] = useState(1);
    const [moisIndex, setMoisIndex] = useState(0);
    const moisList = [
        { nom: 'Janvier', jours: 31 },
        { nom: 'Février', jours: 29 },
        { nom: 'Mars', jours: 31 },
        { nom: 'Avril', jours: 30 },
        { nom: 'Mai', jours: 31 },
        { nom: 'Juin', jours: 30 },
        { nom: 'Juillet', jours: 31 },
        { nom: 'Août', jours: 31 },
        { nom: 'Septembre', jours: 30 },
        { nom: 'Octobre', jours: 31 },
        { nom: 'Novembre', jours: 30 },
        { nom: 'Décembre', jours: 31 },
    ];



    //gestion changement de valeur dans la liste des mois 
    //si un jour comme le 31 n'existe pas dans un mois, le ramène à la valeur 1
    const handleMoisChange = (e) => {
        const newIndex = parseInt(e.target.value);
        const joursMax = moisList[newIndex].jours;

        setMoisIndex(newIndex);

        if (Jour > joursMax) {
            // reset si jour invalide
            setJour(1); 
        }
    };

    //remplit la liste de jours lié au mois sélectionné (28, 30, 31 jours par défaut)
    const joursDuMois = Array.from(
        { length: moisList[moisIndex].jours },
        (_, i) => i + 1
    );

    //s'active lorsqu'une catégorie est sélectionné : appel à la base des thèmes correspondants à la catégorie choisie
    useEffect(() =>{

        if (CategorieList.includes(Categorie)){
            setIsThemeDisabled(false)
            loadDataTheme_Rendu1();
        }
        else{
            setIsThemeDisabled(true);
            setThemeSelectionne("null");
        }
    }, [Categorie])


    //lorsqu'un thème est choisi dans la liste
    const handleChangeTheme = (valeur) => {
        const selectedId = valeur.target.options[valeur.target.selectedIndex].dataset.id;

        setThemeSelectionne(valeur.target.value);
        setThemeID(selectedId);
    }
    

    //charge les données de la liste de thèmes par rapport à l'élément sélectionné dans la liste des catégorie
    const loadDataTheme_Rendu1 = async () => {
        if (Categorie !== ''){
            setLoading(true);
            try{
                const res = await fetch('http://localhost:5000/api/formation/themes', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        categorie : Categorie
                    })
                });

                const data = await res.json();
            
                if (res.ok) {
                    setTheme(data);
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

    //-----------------------------RENDU 2-----------------------------
    const [Formateur, setFormateur] = useState([]);
    const [FormateurOccasionnelListe, setFormateurOccasionnelListe] = useState([]);

    const [FormateurSelectionne, setFormateurSelectionne] = useState('null');
    const [FormateurOccasionnelSelectionne, setFormateurOccasionnelSelectionne] = useState('null');
    const [FormateurOccasionnel, setFormateurOccasionnel] = useState('');

    const [FormateurID, setFormateurID] = useState('');
    const [FormateurOccasionnelID, setFormateurOccasionnelID] = useState('');

    const [EstPresentiel, setEstPresentiel] = useState(false);
    const [EstEnLigne, setEstEnLigne] = useState(false);
    const [EstMixte, setEstMixte] = useState(false);


    //gérer les affichages de champs
    const [FormateurDisabled, setFormateurDisabled] = useState(false);
    const [FormateurOccasionnelInputDisabled, setFormateurOccasionnelInputDisabled] = useState(false);
    const [FormateurOccasionnelListeDisabled, setFormateurOccasionnelListeDisabled] = useState(false);

    //checkboxes new children
    //variable contenant la liste des codes fonction avec leur ID, code et description
    const [checkboxesChildrenIdCodeDescription, setcheckboxesChildrenIdCodeDescription] = useState([]);
    
    //variable contenant un tableau des IDs des fonctions cochées sur le rendu 2
    const [FonctionID, setFonctionID] = useState([]);

    const [checkboxNamesFonctions, setcheckboxNamesFonctions] = useState([]);

    //boucle sur les noms pour les lier à la checkbox master et les initialiser à faux
    const [checkedRendu2Children, setCheckedRendu2Children] = useState(

        //..acc : élément courant, name : clé faite sur le nom, utilisation d'accolades pour l'utilisation d'un objet
        checkboxNamesFonctions.reduce((acc, name) => ({
            ...acc, [name] : false}), {})
    );


    //permet la sélection des checkboxes enfants (fonctions)
    const [checkedMaster, setCheckedMaster] = useState(false);
    const [checkedAutre, setCheckedAutre] = useState(false);
    const [checkedChildren, setCheckedChildren] = useState({
        child1: false,
        child2: false,
        child3: false,
        child4: false,
        child5: false,
        child6: false,
        child7: false,
        child8: false,
    });


    //si la checkbox du rendu 2 est coché : 'tous les collaborateurs' a été sélectionné
    const handleMasterChange = (EstCoche) => {

        getIDsCheckboxesFonction('tous', EstCoche);

        let newValue = !checkedMaster

        //change l'état des enfants
        setCheckedRendu2Children(prev => {

            //prev représente la valeur actuelle de l'état checkedRendu2Children
            //On utilise cette forme fonctionnelle pour éviter les problèmes liés à des valeurs périmées de l’état si plusieurs mises à jour sont en file d'attente
            const updated = { ...prev };

            checkboxNamesFonctions.forEach ( name => {
                updated[name] = newValue;
            });

            return updated;
        });  
        
    };


    //lorsqu'un formateur est choisi dans la liste
    const handleChangeFormateur = (valeur) => {
        const selectedId = valeur.target.options[valeur.target.selectedIndex].dataset.id;

        setFormateurSelectionne(valeur.target.value);
        setFormateurID(selectedId);

        if (valeur.target.value == 'null'){
            setFormateurOccasionnelInputDisabled(false);
            setFormateurOccasionnelListeDisabled(false);
        }
        else{
            setFormateurOccasionnelInputDisabled(true);
            setFormateurOccasionnelListeDisabled(true);
        }
    }


    //lorsqu'un formateur externe/occasionnel est choisi dans la liste
    const handleChangeFormateurOccasionnelListe = (valeur) => {
        const selectedId = valeur.target.options[valeur.target.selectedIndex].dataset.id;

        setFormateurOccasionnelSelectionne(valeur.target.value);
        setFormateurOccasionnelID(selectedId);

        if (valeur.target.value == 'null'){
            setFormateurOccasionnelInputDisabled(false);
            setFormateurDisabled(false);
        }
        else{
            setFormateurOccasionnelInputDisabled(true);
            setFormateurDisabled(true);
        }
    }

    //lorsqu'un formateur externe/occasionnel est rentré dans l'input texte (un nouveau formateur)
    const handleChangeFormateurOccasionnelInput = (valeur) => {
        setFormateurOccasionnel(valeur);

        if (valeur === ''){
            setFormateurOccasionnelListeDisabled(false);
            setFormateurDisabled(false);
        }
        else{
            setFormateurOccasionnelListeDisabled(true);
            setFormateurDisabled(true);
        }
    }




    //met à jour les checkboxes enfant du rendu 2 
    const handleChildChangeFonctionRendu2 = (objetFonction, EstCoche) => {
        const name = objetFonction.Code.toLowerCase()

        getIDsCheckboxesFonction("", EstCoche, objetFonction);

        setCheckedRendu2Children((prev) => ({
            ...prev,
            [name]: EstCoche,
        }));

    };


    //récupération d'ids
    //objetFonction pour récupérer le contexte de la checkbox et ses données (description, id ...)
    const getIDsCheckboxesFonction = (master ,EstCoche, objetFonction) => {
        const TabIDs = [];

        if (objetFonction) {
            TabIDs.push(objetFonction.ID);
        }
        else if (master === 'tous'){
            checkboxesChildrenIdCodeDescription.forEach(item => {
                const itemName = item.Code.toLowerCase();
                if (checkboxNamesFonctions.includes(itemName)) {
                    TabIDs.push(item.ID);
                }
            });
        }

        if (EstCoche) {
            setFonctionID(prev => Array.from(new Set([...prev, ...TabIDs])));
        } 
        else {
            setFonctionID(prev => prev.filter(id => !TabIDs.includes(id)));
        }
    };


    //lorsqu'un changement survient dans les checkboxes enfants (fonction), met à jour la liste des checkboxes
    useEffect(() => {
        if (checkboxNamesFonctions.length > 0) {
            const initialCheckedState = checkboxNamesFonctions.reduce((acc, name) => {
                acc[name] = false;
                return acc;
            }, {});
            setCheckedRendu2Children(initialCheckedState);
        }
    }, [checkboxNamesFonctions]);


    //met a jour visuellement la checkbox 'tous' et la décoché si une des checkboxe enfant est décochée
    useEffect(() => {
        const allChecked =
            checkboxNamesFonctions.length > 0 &&
            checkboxNamesFonctions.every((name) => checkedRendu2Children[name]);

        setCheckedMaster(allChecked);
    }, [checkedRendu2Children, checkboxNamesFonctions]);


    //-----------------------------RENDU 3-----------------------------

    //variable contenant les noms (name) de toutes les checkboxes enfants agences (children)
    const [checkboxesNamesNew, setcheckboxesNamesNew] = useState([]);

    //variable contenant la liste des agences avec leur ID, description, et région
    const [checkboxesChildrenIdDescriptionName, setCheckboxesChildrenIdDescriptionName] = useState([]);

    //variable contenant la liste des IDs des checkboxes sélectionnées sur la page de rendu 3
    const [AgencesID, setAgenceID] = useState([]);


    //nom de toutes les checkboxes semi master (secteurs)
    const checkboxesMasterName = [ "secteurcv_finance", "secteurlyon", "secteurkara", "secteurreunion", "secteurnord", "secteurnordest", "secteurnordouest", "secteurparis", 
        "secteursudest", "secteursudouestmer", "secteursudouestterre", "secteurfipagest", "secteurparisii", "secteurpatriam", "secteursynergie", "secteurmandataire" ]

    //boucle sur les noms pour les lier à la checkbox master et les initialiser à faux
    const [checkedRendu3Children, setCheckedRendu3Children] = useState(

        //..acc : élément courant, name : clé faite sur le nom, utilisation d'accolades pour l'utilisation d'un objet
        checkboxesMasterName.reduce((acc, name) => ({
            ...acc, [name] : false}), {})
    );


    //checkbox master ('tous les bureaux'), cette variable est liée à la checkbox 'tous les bureaux' et si elle est cochée alors toutes les checkboxes children sont cochées/décochées
    const [checkedRendu3Master, setcheckedRendu3Master] = useState(false);

    

    //Crée les checkboxes master de secteur/région/entreprise
    //si ces checkboxes master sont cochées/décochées, elles modifient également des checkboxes children
    //les checkboxes children qui subissent ces changement sont renseignées dans les variables checkboxesName
    //les variables usestate checkedRendu3Master, setcheckedRendu3Master sont les hooks des checkboxes master
    const checkboxesName = [ "acp", "action_patrimoine", "agen", "aix-en-provence", "amiens", "annecy", "astoria_courtage", "bc_finances", "biarritz", "bordeaux", "cannes", 
        "capium", "chambery", "cv_finance", "dax", "family_patrimoine", "kara_mulhouse", "lille", "lyon_le_block", "macon", "marseille", "montpellier", "mulhouse", "nancy", 
        "nantes", "paris", "parisii_gestion_privee", "pau", "reims", "saint_denis_reunion", "saint_etienne", "sapienta", "solve_patrimoine", "spi_conseil", "strasbourg", "synergie_conseil", 
        "tarbes", "thionville", "toulouse", "valence", "vectra_annecy", "watson_patrimoine" ];

    const [checkedRendu3MasterParis, setcheckedRendu3MasterParis] = useState(false);
    const checkboxesNameParis = ["acp", "paris", "spi_conseil" ];
    
    const [checkedRendu3MasterNord, setcheckedRendu3MasterNord] = useState(false);
    const checkboxesNameNord = ["amiens", "equatio", "lille"];
    
    const [checkedRendu3MasterNordOuest, setcheckedRendu3MasterNordOuest] = useState(false);
    const checkboxesNameNordOuest = ["nantes"];
    
    const [checkedRendu3MasterNordEst, setcheckedRendu3MasterNordEst] = useState(false);
    const checkboxesNameNordEst = ["mulhouse", "nancy", "strasbourg", "thionville"];
    
    const [checkedRendu3MasterGrandLyon, setcheckedRendu3MasterGrandLyon] = useState(false);
    const checkboxesNameGrandLyon = ["lyon_le_block", "macon", "saint_etienne"];
    
    const [checkedRendu3MasterSudEst, setcheckedRendu3MasterSudEst] = useState(false);
    const checkboxesNameSudEst = ["aix-en-provence", "annecy", "cannes", "chambery", "marseille", "montpellier", "valence", "vectra_annecy"];
    
    const [checkedRendu3MasterSudOuestTerre, setcheckedRendu3MasterSudOuestTerre] = useState(false);
    const checkboxesNameSudOuestTerre = ["agen", "pau", "tarbes", "toulouse"];
    
    const [checkedRendu3MasterSudOuestMer, setcheckedRendu3MasterSudOuestMer] = useState(false);
    const checkboxesNameSudOuestMer = ["biarritz", "bordeaux", "dax"];
    
    const [checkedRendu3MasterLaReunion, setcheckedRendu3MasterLaReunion] = useState(false);
    const checkboxesNameLaReunion = ["saint_denis_reunion"];
    
    const [checkedRendu3MasterCVFinance, setcheckedRendu3MasterCVFinance] = useState(false);
    const checkboxesNameCVFinance = ["cv_finance"];

    const [checkedRendu3MasterKaraFinance, setcheckedRendu3MasterKaraFinance] = useState(false);
    const checkboxesNameKaraFinance = ["kara_mulhouse"];
    
    const [checkedRendu3MasterMandataire, setcheckedRendu3MasterMandataire] = useState(false);
    const checkboxesNameMandataire = ["astoria_courtage"];
    
    const [checkedRendu3MasterPatriam, setcheckedRendu3MasterPatriam] = useState(false);
    const checkboxesNamePatriam = ["action_patrimoine", "bc_finances", "capium", "family_patrimoine", "solve_patrimoine", "watson_patrimoine"];
    
    const [checkedRendu3MasterFipagest, setcheckedRendu3MasterFipagest] = useState(false);
    const checkboxesNameFipagest = ["reims"];
    
    const [checkedRendu3MasterParisii, setcheckedRendu3MasterParisii] = useState(false);
    const checkboxesNameParisii = ["parisii_gestion_privee"];

    const [checkedRendu3MasterSynergieConseil, setcheckedRendu3MasterSynergieConseil] = useState(false);
    const checkboxesNameSynergieConseil = ["synergie_conseil"];


    //regroupe toutes les checkboxes master avec leur variable valeur hook
    const masterCheckboxStates = {
        paris: checkedRendu3MasterParis,
        nord: checkedRendu3MasterNord,
        nordouest: checkedRendu3MasterNordOuest,
        nordest: checkedRendu3MasterNordEst,
        grandlyon: checkedRendu3MasterGrandLyon,
        sudest: checkedRendu3MasterSudEst,
        sudouestterre: checkedRendu3MasterSudOuestTerre,
        sudouestmer: checkedRendu3MasterSudOuestMer,
        lareunion: checkedRendu3MasterLaReunion,
        cv: checkedRendu3MasterCVFinance,
        kara: checkedRendu3MasterKaraFinance,
        mandataires: checkedRendu3MasterMandataire,
        patriam: checkedRendu3MasterPatriam,
        fipagest: checkedRendu3MasterFipagest,
        parisii: checkedRendu3MasterParisii,
        synergie: checkedRendu3MasterSynergieConseil
    };

    //regroupe toutes les checkboxes master avec leur setter hook
    const masterCheckboxSetters = {
        paris: setcheckedRendu3MasterParis,
        nord: setcheckedRendu3MasterNord,
        nordouest: setcheckedRendu3MasterNordOuest,
        nordest: setcheckedRendu3MasterNordEst,
        grandlyon: setcheckedRendu3MasterGrandLyon,
        sudest: setcheckedRendu3MasterSudEst,
        sudouestterre: setcheckedRendu3MasterSudOuestTerre,
        sudouestmer: setcheckedRendu3MasterSudOuestMer,
        lareunion: setcheckedRendu3MasterLaReunion,
        cv: setcheckedRendu3MasterCVFinance,
        kara: setcheckedRendu3MasterKaraFinance,
        mandataires: setcheckedRendu3MasterMandataire,
        patriam: setcheckedRendu3MasterPatriam,
        fipagest: setcheckedRendu3MasterFipagest,
        parisii: setcheckedRendu3MasterParisii,
        synergie: setcheckedRendu3MasterSynergieConseil
    };

    //regroupe toutes les checkboxes master avec leur checkboxes children correspondantes
    const checkboxGroups = {
        tous: checkboxesName,
        paris: checkboxesNameParis,
        nord: checkboxesNameNord,
        nordouest: checkboxesNameNordOuest,
        nordest: checkboxesNameNordEst,
        grandlyon: checkboxesNameGrandLyon,
        sudest: checkboxesNameSudEst,
        sudouestterre: checkboxesNameSudOuestTerre,
        sudouestmer: checkboxesNameSudOuestMer,
        lareunion: checkboxesNameLaReunion,
        cv: checkboxesNameCVFinance,
        kara: checkboxesNameKaraFinance,
        mandataires: checkboxesNameMandataire,
        patriam: checkboxesNamePatriam,
        fipagest: checkboxesNameFipagest,
        parisii: checkboxesNameParisii,
        synergie: checkboxesNameSynergieConseil
    };




    //à l'ouverture de la page
    useEffect(() => {

        //récupère l'ID courant du collaborateur connecté
        const ID = searchParams.get('id');
        setIDCollaborateur(ID);
            


        //remplit la liste des formateurs et les stockes dans la variable Formateur utilisée dans le Rendu 2
        async function fetchData_FormateursInternes(){
            const tempData = await GetListe_FormateursInternes();

            setFormateur(tempData);
        }

        //remplit la liste des formateurs externes et les stockes dans la variable FormateurOccassionnel utilisée dans le Rendu 2
        async function fetchData_FormateursExternes(){
            const tempData = await GetListe_FormateursExternes();

            setFormateurOccasionnelListe(tempData);
        }


        //remplit la liste des bureaux/agences et les stockes dans la variable Bureaux utilisée dans le Rendu 3
        async function fetchData_bureaux(){
            const tempData = await GetListe_Bureaux();

            //récupère tout les éléments
            setCheckboxesChildrenIdDescriptionName(tempData);

            const names = tempData.map(bureau => bureau.Description.toLowerCase());

            //récupère les name des checkbox qui seront attribués à la création des checkboxes dans le rendu 3
            setcheckboxesNamesNew(names);
        }


        //remplit la liste des codes fonctions et les stockes dans la variable des codes fonction utilisée dans le Rendu 2
        async function fetchData_codesfonction(){
            const tempData = await GetListe_CodesFonction();

            setcheckboxesChildrenIdCodeDescription(tempData);

            const names = tempData.map(fonction => fonction.Code.toLowerCase());

            //récupère les name des checkbox qui seront attribués à la création des checkboxes dans le rendu 3
            setcheckboxNamesFonctions(names);
        }



        fetchData_FormateursInternes();
        fetchData_FormateursExternes();
        fetchData_bureaux();
        fetchData_codesfonction();

    }, []);
    



    //lorsqu'un changement survient dans les checkboxes enfant (agences), on met à jour la liste des checkboxes enfant
    useEffect(() => {
        if (checkboxesNamesNew.length > 0) {
            const initialCheckedState = checkboxesNamesNew.reduce((acc, name) => {
                acc[name] = false;
                return acc;
            }, {});
            setCheckedRendu3Children(initialCheckedState);
        }
    }, [checkboxesNamesNew]);


    //si la checkbox du rendu 3 est cochée : 'tous les bureaux' ou si une des checkboxes master a été sélectionnée
    const handleMasterChangeRendu3 = (secteur) => {
        let newValue;

        if (secteur === 'tous'){
            newValue = !checkedRendu3Master;

            //réinitialise les checkboxes semi master
            setcheckedRendu3Master(newValue);
            setcheckedRendu3MasterParis(false);
            setcheckedRendu3MasterNord(false);
            setcheckedRendu3MasterNordOuest(false);
            setcheckedRendu3MasterNordEst(false);
            setcheckedRendu3MasterGrandLyon(false);
            setcheckedRendu3MasterSudEst(false);
            setcheckedRendu3MasterSudOuestTerre(false);
            setcheckedRendu3MasterSudOuestMer(false);
            setcheckedRendu3MasterLaReunion(false);
            setcheckedRendu3MasterCVFinance(false);
            setcheckedRendu3MasterKaraFinance(false);
            setcheckedRendu3MasterMandataire(false);
            setcheckedRendu3MasterPatriam(false);
            setcheckedRendu3MasterFipagest(false);
            setcheckedRendu3MasterParisii(false);
            setcheckedRendu3MasterSynergieConseil(false);

            //change l'état des enfants
            setCheckedRendu3Children(prev => {

                //prev représente la valeur actuelle de l'état checkedRendu3Children
                //On utilise cette forme fonctionnelle pour éviter les problèmes liés à des valeurs périmées de l’état si plusieurs mises à jour sont en file d'attente
                const updated = { ...prev };

                checkboxesNamesNew.forEach ( name => {
                    updated[name] = newValue;
                });

                return updated;
            });  
                
            getIDsCheckboxesChildren(secteur, newValue);  

            //si les champs checkboxes ont été encadré en rouge
            if (newValue)
                effacerChampsNonSaisie(3, 'container_checkboxes')
        }

        //autres checkboxes master
        else if (secteur in checkboxGroups){
            const checkboxesListe = checkboxGroups[secteur];
            newValue = !masterCheckboxStates[secteur];

            masterCheckboxSetters[secteur](newValue);
            
            setCheckedRendu3Children(prev => {
                const updated = { ...prev };
                checkboxesListe.forEach(name => {
                    updated[name] = newValue;
                });
                return updated;
            });

            getIDsCheckboxesChildren(secteur, newValue);

            //si les champs checkboxes ont été encadré en rouge
            if (newValue)
                effacerChampsNonSaisie(3, 'container_checkboxes')
        }

        else{
            console.log('rien');
        }

    };

    //met à jour les checkboxes enfant du rendu 3 
    const handleChildChangeRendu3 = (objetAgence, EstCoche) => {
        const name = objetAgence.Description.toLowerCase()

        getIDsCheckboxesChildren("", EstCoche, objetAgence);

        setCheckedRendu3Children((prev) => ({
            ...prev,
            [name]: !prev[name],
        }));

        
        

    };


    //récupération d'ids
    //objetAgence pour récupérer le contexte de la checkbox et ses données (description, id ...)
    const getIDsCheckboxesChildren = (master, EstCoche, objetAgence) => {
        const TabIDs = [];

        if (!objetAgence) {
            const checkboxesNames = checkboxGroups[master];

            checkboxesChildrenIdDescriptionName.forEach(item => {
                const itemName = item.Description.toLowerCase();
                if (checkboxesNames.includes(itemName)) {
                    TabIDs.push(item.ID);
                }
            });
        } 
        else {
            TabIDs.push(objetAgence.ID);
        }

        if (EstCoche) {
            setAgenceID(prev => Array.from(new Set([...prev, ...TabIDs])));
        } 
        else {
            setAgenceID(prev => prev.filter(id => !TabIDs.includes(id)));
        }
    };


    //récupère la liste des collaborateurs correspondants à la sélection des fonctions et agences qui ont été faites
    const loadDataFromFonctionAgenceSelectedGetCollaborateur = async () => {
        if (AgencesID.length !== 0){
            setLoading(true);
            setNombreLignes(0);

            try{
                const res = await fetch('http://localhost:5000/api/formation/recupCollabs', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        tabAgenceIDs : AgencesID,
                        tabFonctionIDs : FonctionID
                    })
                });

                const data = await res.json();
            
                if (res.ok) {
                    setCollaborateurAgence(data);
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


    //met a jour visuellement la checkbox 'tous' et la décoche si une des checkboxe enfant est décochée
    useEffect(() => {
        const allChecked =
            checkboxesNamesNew.length > 0 &&
            checkboxesNamesNew.every((name) => checkedRendu3Children[name]);

        setcheckedRendu3Master(allChecked);
    }, [checkedRendu3Children, checkboxesNamesNew]);



    //-----------------------------RENDU 4-----------------------------

    //variable contenant les collaborateurs correspondants aux agences sélectionnées dans le rendu 3
    const [CollaborateurAgence, setCollaborateurAgence] = useState([]);
    const [CollaborateursIDs, setCollaborateursIDs] = useState([]);



/*
    const sharedProps = {
        Jour, setJour,
        moisIndex, handleMoisChange, moisList, joursDuMois,
        Annee, setAnnee,
        Heure, setHeure,
        Minute, setMinute,
        DureeHeure, setDureeHeure,
        DureeMinute, setDureeMinute,
        EstObligatoire, setEstObligatoire
    };
*/
    
    //permet le calcul du nombre de lignes du tableau de collaborateur
    const Table_Rendu4 = useRef(null);
    const [nombreLignes, setNombreLignes] = useState(0);


    //affiche le nombre de ligne dans label
    const calculerNombreLignes = () => {
        if (Table_Rendu4.current) {
            const lignes = Table_Rendu4.current.querySelectorAll('tbody tr').length;
            setNombreLignes(lignes);
        }
    };


    //lorsque le tableau de collaborateurs est complètement à jour et que la variable s'est mise à jour
    useEffect(() => {
        calculerNombreLignes();
    }, [CollaborateurAgence]);


    //ajoute les ids des checkboxes correspondants aux collaborateurs du tableau du rendu 4
    const handleCheckboxes_TableauCollaborateurs = (IDCollab, EstCoche) => {

        if (EstCoche) {
            setCollaborateursIDs(prev => [...prev, IDCollab]);
        } 
        else {
            setCollaborateursIDs(prev => prev.filter(id => id !== IDCollab));
        }
    }


    //gère la checkbox master du tableau collaborateurs 
    const allChecked = CollaborateurAgence.length > 0 && CollaborateurAgence.every(c => CollaborateursIDs.includes(c.ID));
    const someChecked = CollaborateurAgence.some(c => CollaborateursIDs.includes(c.ID)) && !allChecked;

    //met à jour les checkboxes des lignes du tableau si la checkbox master est cochée
    const handleMasterCheckbox = (e) => {
        const isChecked = e.target.checked;

        if (isChecked) {
            // coche tous les collaborateurs
            CollaborateurAgence.forEach(collab => {
                if (!CollaborateursIDs.includes(collab.ID)) {
                    handleCheckboxes_TableauCollaborateurs(collab.ID, true);
                }
            });

            //si les champs checkboxes ont été encadré en rouge
            effacerChampsNonSaisie(4, 'tab_checkboxes')

        } else {
            // décoche tous les collaborateurs
            CollaborateurAgence.forEach(collab => {
                if (CollaborateursIDs.includes(collab.ID)) {
                    handleCheckboxes_TableauCollaborateurs(collab.ID, false);
                }
            });
        }
    };



    //barre de progression (étapes de création d'une formation)
    //DOIT ÊTRE DÉCLARÉ APRES LES CONST RENDU 1, 2, 3 et 4
    //step permet de suivre l'étape active
    const [step, setStep] = useState(0);
    const totalEtape = 4;

    /*function renderStep(step, sharedProps) {*/
    function renderStep(step) {
        switch (step) {
            case 0:
                return <Rendu1 
                            categorie={Categorie}
                            setCategorie={setCategorie}
                            Theme={Theme}
                            ThemeSelectionne={ThemeSelectionne}
                            handleChangeTheme={handleChangeTheme}
                            isThemeDisabled={isThemeDisabled}
                            jour={Jour}
                            setJour={setJour}
                            mois={moisIndex}
                            handleMoisChange={handleMoisChange}
                            moisList={moisList}
                            joursDuMois={joursDuMois}
                            annee={Annee}
                            setAnnee={setAnnee}
                            heure={Heure}
                            setHeure={setHeure}
                            minute={Minute}
                            setMinute={setMinute}
                            estObligatoire={EstObligatoire}
                            setEstObligatoire={setEstObligatoire}
                            dureeHeure={DureeHeure}
                            setDureeHeure={setDureeHeure}
                            dureeMinute={DureeMinute}
                            setDureeMinute={setDureeMinute} 

                            ChampsRemplis_Rendu1={ChampsRemplis_Rendu1}
                            effacerChampsNonSaisie={effacerChampsNonSaisie}
                        />;
            case 1:
                return <Rendu2 
                            formateur={Formateur}
                            formateurSelectionne={FormateurSelectionne}
                            formateurOccasionnelListe={FormateurOccasionnelListe}
                            formateurOccasionnelSelectionne={FormateurOccasionnelSelectionne}
                            formateurOccasionnel={FormateurOccasionnel}
                            handleChangeFormateur={handleChangeFormateur}
                            handleChangeFormateurOccasionnelListe={handleChangeFormateurOccasionnelListe}
                            handleChangeFormateurOccasionnelInput={handleChangeFormateurOccasionnelInput}
                            setFormateurOccasionnel={setFormateurOccasionnel}

                            FormateurDisabled={FormateurDisabled}
                            FormateurOccasionnelInputDisabled={FormateurOccasionnelInputDisabled}
                            FormateurOccasionnelListeDisabled={FormateurOccasionnelListeDisabled}

                            estPresentiel={EstPresentiel}
                            setEstPresentiel={setEstPresentiel}
                            estEnLigne={EstEnLigne}
                            setEstEnLigne={setEstEnLigne}
                            estMixte={EstMixte}
                            setEstMixte={setEstMixte}
                            checkedMaster={checkedMaster}
                            onChangeMaster={handleMasterChange}

                            checkboxesChildrenIdCodeDescription={checkboxesChildrenIdCodeDescription}
                            onChangeChild={handleChildChangeFonctionRendu2}
                            checkedRendu2Children={checkedRendu2Children}

                            checkedChild1={checkedChildren.child1}
                            onChangeChild1={() => setCheckedChildren((prev) => ({ ...prev, child1: !prev.child1 })) }
                            checkedChild2={checkedChildren.child2}
                            onChangeChild2={() => setCheckedChildren((prev) => ({ ...prev, child2: !prev.child2 })) }
                            checkedChild3={checkedChildren.child3}
                            onChangeChild3={() => setCheckedChildren((prev) => ({ ...prev, child3: !prev.child3 })) }
                            checkedChild4={checkedChildren.child4}
                            onChangeChild4={() => setCheckedChildren((prev) => ({ ...prev, child4: !prev.child4 })) }
                            checkedChild5={checkedChildren.child5}
                            onChangeChild5={() => setCheckedChildren((prev) => ({ ...prev, child5: !prev.child5 })) }
                            checkedChild6={checkedChildren.child6}
                            onChangeChild6={() => setCheckedChildren((prev) => ({ ...prev, child6: !prev.child6 })) }
                            checkedChild7={checkedChildren.child7}
                            onChangeChild7={() => setCheckedChildren((prev) => ({ ...prev, child7: !prev.child7 })) }
                            checkedChild8={checkedChildren.child8}
                            onChangeChild8={() => setCheckedChildren((prev) => ({ ...prev, child8: !prev.child8 }))}
                            checkedAutre={checkedAutre}
                            setCheckedAutre={setCheckedAutre}

                            ChampsRemplis_Rendu2={ChampsRemplis_Rendu2}
                            effacerChampsNonSaisie={effacerChampsNonSaisie}
                    />;
                        
            case 2:
                return <Rendu3 
                            checkedMaster={checkedRendu3Master}
                            onChangeMaster={handleMasterChangeRendu3}
                            checkedMasterParis={checkedRendu3MasterParis}
                            checkedMasterNord={checkedRendu3MasterNord}
                            checkedMasterNordOuest={checkedRendu3MasterNordOuest}
                            checkedMasterNordEst={checkedRendu3MasterNordEst}
                            checkedMasterGrandLyon={checkedRendu3MasterGrandLyon}
                            checkedMasterSudEst={checkedRendu3MasterSudEst}
                            checkedMasterSudOuestTerre={checkedRendu3MasterSudOuestTerre}
                            checkedMasterSudOuestMer={checkedRendu3MasterSudOuestMer}
                            checkedMasterLaReunion={checkedRendu3MasterLaReunion}
                            checkedMasterCV={checkedRendu3MasterCVFinance}
                            checkedMasterKara={checkedRendu3MasterKaraFinance}
                            checkedMasterMandataires={checkedRendu3MasterMandataire}
                            checkedMasterPatriam={checkedRendu3MasterPatriam}
                            checkedMasterFipagest={checkedRendu3MasterFipagest}
                            checkedMasterParisii={checkedRendu3MasterParisii}
                            checkedMasterSynergie={checkedRendu3MasterSynergieConseil}
                            checkboxesChildrenIdDescriptionName={checkboxesChildrenIdDescriptionName}
                            checkboxesNamesNew={checkboxesNamesNew}
                            checkedChildren={checkedRendu3Children}
                            onChangeChild={handleChildChangeRendu3}

                            ChampsRemplis_Rendu3={ChampsRemplis_Rendu3}
                            effacerChampsNonSaisie={effacerChampsNonSaisie}
                        />;

            case 3: 
                return <Rendu4
                            Collaborateurs={CollaborateurAgence}
                            nombreLignes={nombreLignes}
                            Table_Rendu4={Table_Rendu4}
                            onClickCheckboxes={handleCheckboxes_TableauCollaborateurs}
                            onClickCheckboxMaster={handleMasterCheckbox}
                            someChecked={someChecked}
                            allChecked={allChecked}
                            CollaborateursIDs={CollaborateursIDs}

                            ChampsRemplis_Rendu4={ChampsRemplis_Rendu4}
                            effacerChampsNonSaisie={effacerChampsNonSaisie}
                        />;


            default:
                return null;
        }
    }

    //permet de vérifier si les champs saisis dans les différents rendus ont bien été remplis
    const ValiderSaisieDesChamps = (step) => {
        switch(step){
            case 0:
                const ChampsRemplisRendu1 = {};
                const annee = parseInt(Annee, 10);
                const heure = parseInt(Heure, 10);
                const minute = parseInt(Minute, 10);
                const duree_heure = parseInt(DureeHeure, 10);
                const duree_minute = parseInt(DureeMinute, 10);

                if (!CategorieList.includes(Categorie))
                    ChampsRemplisRendu1.categorie = true;
                if (ThemeSelectionne === 'null')
                    ChampsRemplisRendu1.theme = true;
                if (Annee.length !== 4 || !/^\d+$/.test(Annee) || isNaN(annee) || annee < new Date().getFullYear() || annee > (new Date().getFullYear() + 25))
                    ChampsRemplisRendu1.annee = true;
                if ((Heure === '') || !/^\d+$/.test(Heure) || (heure < 0) || (heure > 23))
                    ChampsRemplisRendu1.heure = true;
                if ((Minute === '') || !/^\d+$/.test(Minute) || (minute < 0) || (minute > 59))
                    ChampsRemplisRendu1.minute = true;
                if ((DureeHeure === '') || !/^\d+$/.test(DureeHeure) || (duree_heure < 0) || (duree_heure > 23))
                    ChampsRemplisRendu1.duree_heure = true;
                if ((DureeMinute === '') || !/^\d+$/.test(DureeMinute) || (duree_minute < 0) || (duree_minute > 59))
                    ChampsRemplisRendu1.duree_minute = true;
                if ((duree_minute === 0) && (duree_heure === 0)){
                    ChampsRemplisRendu1.duree_minute = true;
                    ChampsRemplisRendu1.duree_heure = true;
                }
                
                setChampsRemplis_Rendu1(ChampsRemplisRendu1);
                
                //si la variable 'ChampsRemplisRendu1' est vide on return true
                //ça veut dire que tous les champs web ont été remplis
                if (Object.keys(ChampsRemplisRendu1).length === 0)
                    return true;
                else 
                    return false;


            case 1:
                const ChampsRemplisRendu2 = {};

                if ((FormateurSelectionne === 'null') && (FormateurOccasionnel === '') && (FormateurOccasionnelSelectionne === 'null')){
                    ChampsRemplisRendu2.formateur = true;
                    ChampsRemplisRendu2.formateurOccasionnel = true;
                }
                if ((EstEnLigne === false) && (EstPresentiel === false) && (EstMixte === false)){
                    ChampsRemplisRendu2.enLigne = true;
                    ChampsRemplisRendu2.enPresentiel = true;
                    ChampsRemplisRendu2.mixte = true;
                }
                
                
                setChampsRemplis_Rendu2(ChampsRemplisRendu2);
                
                //si la variable 'ChampsRemplisRendu2' est vide on return true
                //ça veut dire que tous les champs web ont été remplis
                if (Object.keys(ChampsRemplisRendu2).length === 0)
                    return true;
                else 
                    return false;


            case 2:
                const ChampsRemplisRendu3 = {};

                if (AgencesID.length === 0){
                    ChampsRemplisRendu3.container_checkboxes = true;
                }

                setChampsRemplis_Rendu3(ChampsRemplisRendu3);
                
                //si la variable 'ChampsRemplisRendu3' est vide on return true
                //ça veut dire que tous les champs web ont été remplis
                if (Object.keys(ChampsRemplisRendu3).length === 0)
                    return true;
                else 
                    return false;


            case 3:
                break;

            default:
                console.log('fail');
        }
    }


    //au clic du bouton 'Envoyer les convocations'
    //si des collaborateurs ont été sélectionné, ouvre une popup de confirmation
    //sinon encadre de rouge les checkboxes a coché
    const handleConvocations = () => {
        if (CollaborateursIDs.length !== 0)
            setIsPopupConfirmOpen(true);
        else{
            const ChampsRemplisRendu4 = {}
            ChampsRemplisRendu4.tab_checkboxes = true;
            setChampsRemplis_Rendu4(ChampsRemplisRendu4);
        }
    }

    //efface les cadres rouges autour des champs obligatoires lorsque les éléments nécessaires ont été remplis
    const effacerChampsNonSaisie = (rendu, champ) => {
        switch(rendu){
            case 1:
                setChampsRemplis_Rendu1((prev) => {
                    const nouvellesErreurs = { ...prev };
                    delete nouvellesErreurs[champ];
                    return nouvellesErreurs;
                });
                break;

            case 2:
                if (['enPresentiel', 'enLigne', 'mixte'].includes(champ))
                    setChampsRemplis_Rendu2((prev) => {
                        const nouvellesErreurs = { ...prev };
                        delete nouvellesErreurs['enPresentiel'];
                        delete nouvellesErreurs['enLigne'];
                        delete nouvellesErreurs['mixte'];
                        return nouvellesErreurs;
                    });
                if (['formateur', 'formateurOccasionnel'].includes(champ))
                    setChampsRemplis_Rendu2((prev) => {
                        const nouvellesErreurs = { ...prev };
                        delete nouvellesErreurs['formateur'];
                        delete nouvellesErreurs['formateurOccasionnel'];
                        return nouvellesErreurs;
                    });
                break;

            case 3:
                setChampsRemplis_Rendu3((prev) => {
                        const nouvellesErreurs = { ...prev };
                        delete nouvellesErreurs[champ];
                        return nouvellesErreurs;
                });
                break;

            case 4:
                setChampsRemplis_Rendu4((prev) => {
                        const nouvellesErreurs = { ...prev };
                        delete nouvellesErreurs[champ];
                        return nouvellesErreurs;
                });
                break;

        }
        
    };

    //si les boutons oui/non de la popup de confirmation sont cliqués
    const ConfirmClic = (userConfirmed) => {
        if (userConfirmed){

            //Variables du rendu 1
            console.log("Categorie : " + Categorie);
            console.log("ThemeID : " + ThemeID);
            console.log("Jour : " + Jour);
            console.log("moisIndex : " + moisIndex);
            console.log("Annee : " + Annee);
            console.log("Heure : " + Heure);
            console.log("Minute : " + Minute);
            console.log("EstObligatoire : " + EstObligatoire);
            console.log("DureeHeure : " + DureeHeure);
            console.log("DureeMinute : " + DureeMinute);
                            
            //Variables du rendu 2
            console.log("FormateurID : " + FormateurID);
            console.log("FormateurOccasionnel : " + FormateurOccasionnel);
            console.log("FormateurOccasionnel Liste ID: " + FormateurOccasionnelID);
            console.log("FormateurOccasionnel Liste Description: " + FormateurOccasionnelSelectionne);
            console.log("EstEnLigne : " + EstEnLigne);
            console.log("EstPresentiel : " + EstPresentiel);
            console.log("EstMixte : " + EstMixte);
            console.log("FonctionID : " + FonctionID);
                        
            //Variables du rendu 3
            console.log("AgencesID : " + AgencesID);

            //Variables du rendu 4
            console.log("CollaborateursIDs : " + CollaborateursIDs);

            sendData();
            setIsPopupConfirmOpen(false);
        }
        else{
            setIsPopupConfirmOpen(false);
        }
    }

    //envoie la liste des IDs de collaborateurs (participants), toutes les infos de la page sur la création de la formation voulue
    const sendData = async() =>{
        //if (ValiderSaisieDesChamps){
            setLoading(true);
            try{
                const res = await fetch('http://localhost:5000/api/formation/creation', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({

                        //Variables du rendu 1
                        categorie : Categorie,
                        themeID : ThemeID,
                        themeDescription : ThemeSelectionne,
                        jour : Jour,
                        mois : moisIndex,
                        annee : Annee,
                        heure : Heure,
                        minutes : Minute,
                        estObligatoire : EstObligatoire,
                        duree_heure : DureeHeure,
                        duree_minutes : DureeMinute,
                        
                        //Variables du rendu 2
                        formateurID : FormateurID,
                        formateurDescription : FormateurSelectionne,
                        formateurOccasionnelID : FormateurOccasionnelID,
                        formateurOccasionelDescription : FormateurOccasionnelSelectionne,
                        formateurOccasionnel : FormateurOccasionnel,
                        enLigne : EstEnLigne,
                        enPresentiel : EstPresentiel,
                        estMixte : EstMixte,
                        tabFonctionIDs : FonctionID,
                        
                        //Variables du rendu 3
                        tabAgenceIDs : AgencesID,

                        //Variables du rendu 4
                        tabCollaborateurIDs : CollaborateursIDs
                    })
                });

                const data = await res.json();
            
                if (res.ok) {
                    
                    const param1 = new URLSearchParams({id : IDCollaborateur});
                    const param2 = new URLSearchParams({CategorieFormation : Categorie});
                    const param3 = new URLSearchParams({IDsCollaborateurs : CollaborateursIDs.join(",")});
                    navigate(`/formation/creation/recap?${param1.toString()}&${param2.toString()}&${param3.toString()}`);
                    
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
        //}
    }


    //passe à l'onglet suivant
    //utlisation de la variable REACT 'prev' qui est recommandée lorsque la nouvelle valeur dépend de l’ancienne (ici les anciens onglets)
    //REACT fournit la dernière valeur à jour
    const next = () => {
        const tempStep = step;

        if (ValiderSaisieDesChamps(step)){
            //étape suivante
            setStep((prev) => Math.min(prev + 1, 3));

            //si le bouton suivant est cliqué après avoir coché des checkboxes
            if (tempStep === 2){
                loadDataFromFonctionAgenceSelectedGetCollaborateur();
            }
        }

    };

    //passe à l'onglet précédent
    //utlisation de la variable REACT 'prev' qui est recommandée lorsque la nouvelle valeur dépend de l’ancienne (ici les anciens onglets)
    //REACT fournit la dernière valeur à jour
    const previous = () => {
        setStep((prev) => Math.max(prev - 1, 0));
    };


    return (
        <div className='Page_CreationFormation-root'>

            <div className='header'>
                <h1 className='header-titre'>
                    Création d'une nouvelle formation
                </h1>
            </div>
            
            <div className="main">
                <div className="main-container">

                    <ProgressBar step={step} totalEtape={4}/>
                    {/*{renderStep(step, sharedProps)}*/}
                    {renderStep(step)}

                    
                    <div className="main-buttons">
                        {step > 0 
                            && <button className='btn-navigate-tab' onClick={previous}>Précédent</button>}

                        {step < totalEtape-1
                            && <button className='btn-navigate-tab' onClick={next}> Suivant </button>}

                        {step === totalEtape-1
                            && <button className='btn-navigate-tab' onClick={handleConvocations}> Envoyer les convocations </button>}
                    </div>
                </div>
            </div>

            <ConfirmationPopup
                    isOpen={isPopupConfirmOpen}
                    message="Êtes-vous sûr de vouloir envoyer des convocations à ces personnes pour cette formation ?"
                    onConfirm={(userconfirmed) => ConfirmClic(userconfirmed) }
                    onCancel={() => setIsPopupConfirmOpen(false)}
                />

            {loading && (
                <div className="loading-overlay">
                    <div className="spinner"></div>
                </div>
            )}
        </div>
    );
}

export default Creation_Formation;