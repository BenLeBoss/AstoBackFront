import { useEffect, useState, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

import SousMenu_Lien from './SousMenu_Lien';
import '../../styles/Menu/Page_Menu.css';
import MenuItems from './MenuItems';
import DropdownItem from './MenuDropdown';
import { Naviguer_Vers } from '../../Global/Links/Navigation_url_web'

import IconFile from '../../medias/img/file.svg?react';
import IconGear from '../../medias/img/gear.svg?react';
import IconGraduation from '../../medias/img/graduation.svg?react';
import IconUsers from '../../medias/img/users.svg?react';
import IconLink from '../../medias/img/link.svg?react';
import IconSnowflake from '../../medias/img/snowflake.svg?react';
import IconLogOut from '../../medias/img/log-out.svg?react';
import IconFileShield from '../../medias/img/documents/file-shield.svg?react';
import IconWallet from '../../medias/img/documents/wallet.svg?react';
import IconChart from '../../medias/img/documents/chart.svg?react';
import IconClipboard from '../../medias/img/documents/clipboard-list.svg?react';
import IconClipboardUser from '../../medias/img/formations/clipboard-user.svg?react';
import IconShoplocked from '../../medias/img/documents/shop-lock.svg?react';
import IconPuzzlepiece from '../../medias/img/documents/puzzle-piece.svg?react';
import IconSearch from '../../medias/img/gel/magnifying-glass.svg?react';
import IconPlus from '../../medias/img/formations/plus.svg?react';
import IconUserPlus from '../../medias/img/formations/user-plus.svg?react';
import IconList from '../../medias/img/formations/list.svg?react';
import IconExcel from '../../medias/img/formations/file-excel.svg?react';
import IconUsersHandle from '../../medias/img/collaborateurs/users-gear.svg?react';
import IconRecycle from '../../medias/img/formations/recycle.svg?react';
import IconScan from '../../medias/img/formations/scan.svg?react';
import IconBook from '../../medias/img/formations/book.svg?react';

import LogoAstoria from '../../medias/img/Astoria.png'

function Menu(){

    //permet de gérer les affichages en fonction du la barre de navigation
    const [sectionActive, setSectionActive] = useState('Documents');

    const sectionIndexMap = {
        'Documents': 0,
        'Formations': 1,
        'Gel des avoirs': 2,
        'Collaborateurs': 3,
        'Liens utiles': 4
    };

    //prend la position des éléments de la liste
    //sectionActive contient 'Document', 'Formations',...
    //sectionIndexMap[sectionActive] donne la position avec la constante sectionIndexMap déclaré au dessus 
    //calcule ensuitela position de l'élément de la liste, si c'est 'Formations' qui est la valeur 1, alors on fait "2.5 + 1 * 20 = 22.5%" qui représente un pourcentage pour
    //positionner visuellement l'élément actif
    const activeTop = sectionIndexMap[sectionActive] !== undefined
        ? 2.5 + sectionIndexMap[sectionActive] * 20
        : 2.5;

    
    //récupère les paramètres dans l'url de la page qui contient l'id collaborateur
    const [searchParams] = useSearchParams();

    //empêche la page de se charger plusieurs fois ( à cause du StrictMode dans le fichier 'main.jsx' qui recharge les pages 2 fois pour checker les erreurs, et il ne le fait pas en prod)
    const calledOnce = useRef(false);

    //infos collaborateurs
    const [Prenom, setPrenom] = useState("");
    const [Statut, setStatut] = useState("");
    const [IDCollabor, setIDCollaborateur] = useState("");


    //menu déroulant sur le clic de paramètre
    const [open, setOpen] = useState(false);
    let menuRef = useRef();

    
    useEffect(() => {
        //récupère les infos du collaborateur à l'ouverture de la page
        if (!calledOnce.current) {
            GetIDCollaborateur();
            calledOnce.current = true;
        }


        //menu déroulant
        let handler = (e)=>{
        if(!menuRef.current.contains(e.target)){
            setOpen(false);
        }      
        };
        document.addEventListener("mousedown", handler);

        return() =>{
            document.removeEventListener("mousedown", handler);
        }

    }, []);
    
    //récup l'id collaborateur dans l'url
    const GetIDCollaborateur = () =>{
        const IDCollaborateur = searchParams.get('id');
        GetInfoCollaborateur(IDCollaborateur);
    };


    //fait un appel au backend Flask pour récupérer les infos du collaborateur avec un appel à la base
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
                console.log("IDCollaborateur : " + data.IDCollaborateur +  ", Prenom : " + data.prenom + ", Statut : " + data.statut);

                //remplit les champs et variables correspondantes avec les valeurs récupérées de la base
                setIDCollaborateur(data.IDCollaborateur);
                setPrenom(data.prenom);
                setStatut(data.statut);
            } 
            else {
                const status = res.status;
                const message = data.message || 'Erreur serveur';
                throw new Error(`Code ${status} : ${message}`);
            }
        } catch(err){
            console.error('Erreur coté frontend :', err);
            alert(`Erreur : ${err.message}`);
        }
    };
    
    
    //cette fonction permet d'afficher les éléments contenus et correspondants aux onglets sélectionnés dans la barre de navigation à droite de la page
    //le render renvoie les éléments React sur la page avec le composant SousMenu_Lien
    //la fonction Naviguer_Vers utilise les paramètres fournis et le hook navigate de ce composant pour rediriger vers les pages corrrespondantes
    const renderContent = () =>{
        switch(sectionActive){

            //onglet Documents
            case 'Documents':
                return (
                <div className='SousMenu'>
                    <SousMenu_Lien 
                        Icone={IconPuzzlepiece}
                        titre="Produits structurés"
                        label_description="Consultation des produits structurés"
                        EvenementOnClick={() =>  Naviguer_Vers(IDCollabor, "Documents_ProduitsStructurés", "/documents/produitsstrucutures", navigate)}/>
                    <SousMenu_Lien 
                        Icone={IconChart}
                        titre="Fiches d'indices"
                        label_description="Consultation des fiches d'indices"
                        EvenementOnClick={() => Naviguer_Vers(IDCollabor, "Documents_FichesIndices", "/documents/fichesindices", navigate)}/>
                    <SousMenu_Lien 
                        Icone={IconClipboard}
                        titre="Shorts-List & TDB des indices"
                        label_description="Consultation des shorts-Lists et le tableau de bord des indices"
                        EvenementOnClick={() => Naviguer_Vers(IDCollabor, "Documents_ShortsList", "/documents/shortlist&tdbindices", navigate)}/>
                    <SousMenu_Lien 
                        Icone={IconShoplocked}
                        titre="Supports non cotés"
                        label_description="Consultation des supports non cotés"
                        EvenementOnClick={() => Naviguer_Vers(IDCollabor, "Documents_SupportsNonCotes", "/documents/supportnoncotes", navigate)}/>
                    <SousMenu_Lien 
                        Icone={IconWallet}
                        titre="Portefeuille modèle"
                        label_description="Consultation du portefeuille modèle"
                        EvenementOnClick={() => Naviguer_Vers(IDCollabor, "Documents_PortfeuilleModele", "/documents/portefeuillemodele", navigate)}/>
                    <SousMenu_Lien 
                        Icone={IconFileShield}
                        titre="Documents de conformité"
                        label_description="Consultation des documents de conformité"
                        EvenementOnClick={() => Naviguer_Vers(IDCollabor, "Documents_Conformite", "/documents/documentsconformite", navigate)}/>

                </div>);

            //onglet Formations    
            case 'Formations':
                return (
                    <div className='SousMenu'>
                        <SousMenu_Lien 
                            Icone={IconClipboard}
                            titre="Récapitulatif perso"
                            label_description="Consultation d'un tableau récapitulatif des formations suivies"
                            EvenementOnClick={() => Naviguer_Vers(IDCollabor, "Formations_RecapitulatifPerso", "/formation/recap_perso", navigate)}/>
                        <SousMenu_Lien 
                            Icone={IconPlus}
                            titre="Nouvelle formation"
                            label_description="Création d'une nouvelle formation"
                            EvenementOnClick={() => Naviguer_Vers(IDCollabor, "Formations_NouvelleFormation", "/formation/creation", navigate)}/>
                        <SousMenu_Lien 
                            Icone={IconRecycle}
                            titre="Formation rétroactive"
                            label_description="Planification d'une formation qui a déjà été créée/dispensée"
                            EvenementOnClick={() => {}}/>
                        <SousMenu_Lien 
                            Icone={IconUserPlus}
                            titre="Ajout participant"
                            label_description="Ajout de participants à une formation planifiée"
                            EvenementOnClick={() => {}}/>
                        <SousMenu_Lien 
                            Icone={IconClipboardUser}
                            titre="Récapitulatif collaborateurs"
                            label_description="Consultation des formations suivies par tous les collaborateurs"
                            EvenementOnClick={() => {}}/>
                        <SousMenu_Lien 
                            Icone={IconBook}
                            titre="Liste formations"
                            label_description="Consultation de toutes les formations prévues et qui ont été déjà dispensées"
                            EvenementOnClick={() => Naviguer_Vers(IDCollabor, "Formations_ListeFormations", "/formation/liste", navigate)}/>
                        <SousMenu_Lien 
                            Icone={IconExcel}
                            titre="Tri et extraction excel"
                            label_description="Consultation des formations suivies par les collaborateurs et les extraire sous forme de fichier excel"
                            EvenementOnClick={() => {}}/>
                        <SousMenu_Lien 
                            Icone={IconList}
                            titre="Listes déroulantes"
                            label_description="Paramétrage du contenu des listes déroulantes à la création de formations"
                            EvenementOnClick={() => Naviguer_Vers(IDCollabor, "Formations_ListeDeroulantes", "/formation/listes_deroulantes", navigate)}/>
                       
                    </div>
                );

            //onglet Gel des avoirs    
            case 'Gel des avoirs':
                return (
                    <div className='SousMenu'>
                        <SousMenu_Lien 
                            Icone={IconSearch}
                            titre="Recherche"
                            label_description="Effectuer une recherche de personne dans le registre national de gel des avoirs"
                            EvenementOnClick={() => {}}/>
                        <SousMenu_Lien 
                            Icone={IconScan}
                            titre="Scan"
                            label_description="Vérification des clients en scannant les bases de données"
                            EvenementOnClick={() => {}}/>

                    </div>
                );

            //onglet Collaborateurs
            case 'Collaborateurs':
                return (
                    <div className='SousMenu'>
                        <SousMenu_Lien 
                            Icone={IconUserPlus}
                            titre="Nouveau collaborateur"
                            label_description="Création d'une nouvelle fiche collaborateur"
                            EvenementOnClick={() => Naviguer_Vers(IDCollabor, "Collaborateurs_Nouveau", "/collaborateur/ajout", navigate)}/>
                        <SousMenu_Lien 
                            Icone={IconUsersHandle}
                            titre="Gestion des collaborateurs"
                            label_description="Consultation, modification ou suppression de fiche collaborateur"
                            EvenementOnClick={() => Naviguer_Vers(IDCollabor, "Collaborateurs_Liste", "/collaborateur/liste", navigate)}/>

                    </div>
                );

            //onglet Liens utiles
            case 'Liens utiles':
                return <div>Liens utiles</div>

            //Élément par défaut
            default:
                return <div>Bienvenue !</div>
        }
    }

    //permet la navigation vers les pages correspondantes aux éléments du menu déroulant
    const navigate = useNavigate();

    //navigue vers la page de modification de mot de passe en donnant en paramètre l'IDCollaborateur (pour récupérer les infos du collaborateurs par la suite dans la page suivante)
    const navigatePW = () => {
        const param = new URLSearchParams({id : IDCollabor});
        navigate(`/collaborateur/changer_mdp?${param.toString()}`);
    }


    return (
        <div className="PageMenu-root">
            <div className="screen">
                <div className="side-navigation">
                    <a href="#" className="logoAstoria"><img src={LogoAstoria} className="logoImgAstoria"></img></a>
                    <ul className="navigation-links">
                        <MenuItems onClick={() => setSectionActive('Documents')} IconComponent={IconFile} label="Documents" classNameIcon="icon-menu-file" isActive={sectionActive === 'Documents'}/>
                        <MenuItems onClick={() => setSectionActive('Formations')}  IconComponent={IconGraduation} label="Formations" classNameIcon="icon-menu" isActive={sectionActive === 'Formations'}/>
                        <MenuItems onClick={() => setSectionActive('Gel des avoirs')} IconComponent={IconSnowflake} label="Gel des avoirs" classNameIcon="icon-menu-snow" isActive={sectionActive === 'Gel des avoirs'}/>
                        <MenuItems onClick={() => setSectionActive('Collaborateurs')} IconComponent={IconUsers} label="Collaborateurs" classNameIcon="icon-menu" isActive={sectionActive === 'Collaborateurs'}/>
                        <MenuItems onClick={() => setSectionActive('Liens utiles')} IconComponent={IconLink} label="Liens utiles" classNameIcon="icon-menu" isActive={sectionActive === 'Liens utiles'}/>
                        <div className='active' style={{ '--active-top': `${activeTop}%` }}></div>
                    </ul>
                </div>
                <div className="main"> 
                    <div className="top">
                        <h1 className="label-titre">Bonjour, {Prenom || "chargement ..."}</h1>
                          
                        <div className="menu-container" ref={menuRef}>
                            <div className="menu-trigger" onClick={()=>{setOpen(!open)}}>
                                <IconGear className="icon-gear"/>
                            </div>
                            
                            {open && (<div className="menu-dropdown">
                                <h3 className="titre-dropdown">Paramètres utilisateur</h3>
                                <ul>
                                    <DropdownItem text = {"Voir le profil"} link={""} EvenementOnClick={() => {}}/>
                                    <DropdownItem text = {"Modifier le mot de passe"} link={"/collaborateur/changer_mdp"} EvenementOnClick={() => navigatePW()}/>
                                    <DropdownItem text = {"Se déconnecter"} link={""} EvenementOnClick={() => {}}/>
                                </ul>
                            </div>
                            )}
                        </div>
                        


                    </div>
                    <div className="bottom">
                        {renderContent()}
                    </div>
                </div>
            </div>
        </div>
    );
}
export default Menu;