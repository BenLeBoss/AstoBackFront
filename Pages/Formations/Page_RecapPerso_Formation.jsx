import { useEffect, useState, useRef , Fragment} from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

import '../../styles/Formations/Page_RecapPerso_Formation.css'
import RecapFormation_items from './Recap_Items'


function RecapPerso_Formation(){

    //infos collabs du header
    const [Description, setDescription] = useState('');
    const [Fonction, setFonction] = useState('');
    const [Bureau, setBureau] = useState('');

    //infos formations main
    const [Formations, setFormations] = useState([]);

    //paramétrage des URLs
    const [searchParams] = useSearchParams();
    const [IDCollaborateur, setIDCollaborateur] = useState('');

    //chargement après une action (spinner)
    const [loading, setLoading] = useState(false);

    //calcul des heures totales des formations
    let TotalHeure = 0;


    //à l'ouverture de la page
    useEffect(() => {
            //récupère l'ID courant du collaborateur connecté
            const ID = searchParams.get('id');
            setIDCollaborateur(ID);
            
            //charge les données générales de la page
            loadDataHeader(ID);
            loadDataMain(ID);

        }, []);
    

    //remplit les infos du collaborateur (Nom Prenom Emploi Agence) dans la partie header
    //l'appel se fait à l'ouverture de la page dans le UseEffect
    const loadDataHeader = async (IDCollaborateur) => {
        setLoading(true);
        try{
            const res = await fetch('http://localhost:5000/api/menu', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    IDCollab: IDCollaborateur
                })
            });

            const data = await res.json();
        
            if (res.ok) {
                setDescription(data.description);
                setFonction(data.fonctiondescription);
                setBureau(data.agence);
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

    //remplit les formations du collaborateur dans la partie main
    //l'appel se fait à l'ouverture de la page dans le UseEffect
    const loadDataMain = async (IDCollaborateur) =>{
        setLoading(true);
        try{
            const res = await fetch('http://localhost:5000/api/formation/recap_perso', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    IDCollab: IDCollaborateur
                })
            });

            
            const data = await res.json();
        
            if (res.ok) {
                setFormations(data);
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
    

    //charge les formations correspondantes à l'année sélectionnée dans la liste
    const handleChangeInYearList = async(eventListValue) =>{
        setLoading(true);
        const anneeSelectionne = eventListValue.target.value
        try{
            const res = await fetch('http://localhost:5000/api/formation/recap_perso/listeAnnee', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    IDCollab: IDCollaborateur,
                    annee : anneeSelectionne
                })
            });

            const data = await res.json();
        
            if (res.ok) {
                setFormations(data);
            }
            else {
                const status = res.status;
                const message = data.message || 'Erreur serveur';
                throw new Error(`Code ${status} : ${message}`);
            }
        } catch(err){
            console.error('Erreur coté frontend,', err);
            alert(`Erreur : ${err.message}`);
        } finally{
            setLoading(false);
        }
    }


    //transforme les données datetime en données lisibles par l'utilisateur
    function formatHeureDecimalToText(decimal) {
        const heures = Math.floor(decimal);
        const minutes = Math.round((decimal - heures) * 60);
        return `${heures}h${minutes.toString().padStart(2, '0')}`;
    }


    //détermine si les heures effectuées par le collaborateur/utilisateur sont suffisantes pour être conforme
    const Conforme = (typeformation, decimal) =>{
        switch (typeformation){
            case 'Formation Immobilier':
                return decimal >= 14;
                break;
            
            case 'Formation CIF':
                return decimal >= 7;
                break;
            
            case 'Formation d\'Intégration':
                break;

            case 'Formation Complémentaire':
                break;

            default:
                return decimal >= 15;
                break;
        }
    }

    //crée des infobulles pour quand la souris passe sur les éléments de la colonne conformité du tableau (conforme, non conforme, non comptabilisé)
    const getInfoBulle = (typeformation) =>{
        switch (typeformation){
            case 'Formation Immobilier':
                return 'A régulariser avant le 15 novembre car inférieur à 14h';
            
            case 'Formation CIF':
                return 'A régulariser avant le 15 novembre car inférieur à 7h';
            

            default:
                return 'A régulariser avant le 15 novembre car inférieur à 15h';
        }
    }

    return(
        <div className='Page_RecapPerso_Formation-root'>
            <div className='header'>
                <div className='header-titre'>
                    <h1>Récapitulatif des formations effectuées</h1>
                </div>
                <div className='header-souspartie'>
                    <div className='info-collab'>
                        <p value={Description} className='label-Description'>{Description}</p>
                        <p value={Fonction} className='label-Fonction'>{Fonction}</p>
                        <p value={Bureau} className='label-Bureau'>Agence de {Bureau}</p>
                    </div>
                    <div className='liste-annee'>
                        <select name="annee_formation" className='ListeAnnee_formation' onChange={(e) => handleChangeInYearList(e)}>
                            <option value="2025">2025</option>
                            <option value="2024">2024</option>
                            <option value="2023">2023</option>
                            <option value="2022">2022</option>
                            <option value="2021">2021</option> 
                        </select>
                    </div>
                </div>
            </div>
            <div className='main'>
                <table className='table-data-formation'>
                    <thead>
                        <tr>
                            <th scope='col' className='table-col-Formation'>Formation</th>
                            <th scope='col' className='table-col-Theme'>Thème</th>
                            <th scope='col' className='table-col-Date'>Date</th>
                            <th scope='col' className='table-col-Duree'>Durée</th>
                            <th scope='col' className='table-col-Conformite'>Conformité</th>
                        </tr>
                    </thead>
                    
                    <tbody>

                        {Object.entries(Formations.reduce((acc, form) => {

                            //vérifie si le type de formation existe ou non déjà dans l'objet acc (accumulateur)
                            //si l'objet (ici le type de formation) n'existe pas, on le crée et on lui attribue une liste vide []
                            if (!acc[form.TypeFormation]) 
                                acc[form.TypeFormation] = [];

                            //on ajoute la ligne actuelle dans le tableau qui correspond au type de formation
                            acc[form.TypeFormation].push(form);
                            return acc;

                        }, {})).map(([typeFormation, items]) => (
                            <Fragment key={typeFormation}>
                            {items.map((form, index) => (
                                <RecapFormation_items
                                    key={`${typeFormation}-${index}`}
                                    Formation={typeFormation}
                                    Theme={form.ThemeFormation}
                                    Date={form.DatePresenceParticipant}
                                    Duree={form.DureeFormation}
                                    Conformite={form.Conformite || ''}
                                    showFormationCell={index === 0}
                                    rowSpan={index === 0 ? items.length : undefined}
                                />
                            ))}

                            {/* Ligne total des heures pour ce type de formation*/}
                            <tr className='table-data-total-heures'>

                                <td className='colonne-label-total' colSpan="3" >
                                    Total des heures  
                                </td>

                                <td className='colonne-heure-total'>
                                    {formatHeureDecimalToText(
                                        items.reduce((sum, f) => sum + parseFloat(f.DureeFormationBrute || 0), 0)
                                    )}
                                </td>

                                <td className='colonne-label-conformite' >
                                    {
                                        typeFormation === 'Formation Complémentaire' || typeFormation == 'Formation d\'Intégration'? (
                                            <label className='label-noncomptabilise' title='DDA'>Non comptabilisé</label>
                                        ) :
                                        Conforme(typeFormation,
                                            items.reduce((sum, f) => sum + parseFloat(f.DureeFormationBrute || 0), 0)
                                        ) 
                                        && <label className='label-conforme' title='Okay'>Conforme</label> 
                                        || <label className='label-nonconforme' title={getInfoBulle(typeFormation)}>Non conforme</label>
                                    }
                                </td>
                            </tr>

                            </Fragment>
                        ))}
                        </tbody>
                </table>
            </div>


            {loading && (
                    <div className="loading-overlay">
                        <div className="spinner"></div>
                    </div>
            )}
        </div>
        
    );
}
export default RecapPerso_Formation;