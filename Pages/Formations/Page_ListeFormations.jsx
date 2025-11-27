import { useEffect, useState, useRef , Fragment} from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

import '../../styles/Formations/Page_ListeFormations.css'
import Item_Liste_Formations from './Item_ListeFormations';

function Liste_Formations(){


    //infos formations main
    const [FormationsFutures, setFormationsFutures] = useState([]);
    const [FormationsPassees, setFormationsPassees] = useState([]);

    //paramétrage des URLs
    const [searchParams] = useSearchParams();
    const [IDCollaborateur, setIDCollaborateur] = useState('');

    //chargement après une action (spinner)
    const [loading, setLoading] = useState(false);

    //navigation vers d'autres pages
    const navigate = useNavigate()

    //à l'ouverture de la page
    useEffect(() => {
            //récupère l'ID courant du collaborateur connecté
            const ID = searchParams.get('id');
            setIDCollaborateur(ID);
            
            //charge les données générales de la page
            loadData();

        }, []);
    

    //remplit les infos du collaborateur (Nom Prenom Emploi Agence) dans la partie header
    //l'appel se fait à l'ouverture de la page dans le UseEffect
    const loadData = async () => {
        setLoading(true);
        try{
            const res = await fetch('http://localhost:5000/api/formation/liste', {
                method: 'GET',
                headers: { 'Content-Type': 'application/json' }
            });

            const data = await res.json();
        
            if (res.ok) {
                setFormationsFutures(data.FormationsFuturesListe);
                setFormationsPassees(data.FormationsPasseesListe);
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

    const Ouvrir_onglet = (IDFormation, Type) => {
        const param1 = new URLSearchParams({id : IDCollaborateur})
        const param2 = new URLSearchParams({idform : IDFormation})

        if (Type === 'Future')
            navigate(`/formation/liste/future?${param1.toString()}&${param2.toString()}`)
        
        else if (Type === 'Passée')
            navigate(`/formation/liste/passee?${param1.toString()}&${param2.toString()}`)
        
    };



    return(
        <div className='Page_Liste_Formations-root'>
            <div className='header'>
                <div className='header-titre'>
                    <h1>Liste des formations</h1>
                </div>
            </div>
            <div className='main'>
                <div className='container-titre-tableau1'>
                    <h2 className='titre-tableau'>Tableau des formations futures</h2>
                    <table className='table table-data-formation-futures'>
                        <thead>
                            <tr>
                                <th scope='col' className='table-col-Index'></th>
                                <th scope='col' className='table-col-Type'>Type</th>
                                <th scope='col' className='table-col-Theme'>Thème</th>
                                <th scope='col' className='table-col-Date'>Date</th>
                                <th scope='col' className='table-col-Duree'>Durée</th>
                                <th scope='col' className='table-col-EnLignePresentiel'>Lieu</th>
                                <th scope='col' className='table-col-Obligatoire'>Obligatoire</th>
                            </tr>
                        </thead>
                        <tbody>
                            {FormationsFutures.map((form, index) => (
                                <Item_Liste_Formations
                                    key={index} 
                                    ID={form.ID}
                                    Index={index}
                                    TypeFormation={form.TypeFormation}
                                    Theme={form.ThemeFormation}
                                    DateFormation={form.DateFormation}
                                    Duree={form.DureeFormation}
                                    Lieu={form.EnLignePresentielFournisseur}
                                    EstObligatoire={form.EstObligatoireFournisseur}
                                    OuvrirOnglet={Ouvrir_onglet}
                                    Type={"Future"}
                                />
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className='container-titre-tableau2'>
                    <h2 className='titre-tableau'>Tableau des formations passées</h2>
                    <table className='table table-data-formation-passees'>
                        <thead>
                            <tr>
                                <th scope='col' className='table-col-Index'></th>
                                <th scope='col' className='table-col-Type'>Type</th>
                                <th scope='col' className='table-col-Theme'>Thème</th>
                                <th scope='col' className='table-col-Date'>Date</th>
                                <th scope='col' className='table-col-Duree'>Durée</th>
                                <th scope='col' className='table-col-EnLignePresentiel'>Lieu</th>
                                <th scope='col' className='table-col-Obligatoire'>Obligatoire</th>
                            </tr>
                        </thead>
                        <tbody>
                            {FormationsPassees.map((form, index) => (
                                <Item_Liste_Formations 
                                    key={index} 
                                    ID={form.ID}
                                    Index={index}
                                    TypeFormation={form.TypeFormation}
                                    Theme={form.ThemeFormation}
                                    DateFormation={form.DateFormation}
                                    Duree={form.DureeFormation}
                                    Lieu={form.EnLignePresentielFournisseur}
                                    EstObligatoire={form.EstObligatoireFournisseur}
                                    OuvrirOnglet={Ouvrir_onglet}
                                    Type={"Passée"}
                                />
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>


            {loading && (
                    <div className="loading-overlay">
                        <div className="spinner"></div>
                    </div>
            )}
        </div>
        
    );
}
export default Liste_Formations;