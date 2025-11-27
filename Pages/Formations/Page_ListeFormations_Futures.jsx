import { useEffect, useState, useRef , Fragment} from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

import Item_Liste_Formations_Futures from './Item_ListeFormations_Future';
import '../../styles/Formations/Page_ListeFormations_Futures.css'

function FormationFuture(){

    //collaborateurs
    const [Collaborateurs, setCollaborateurs] = useState([]);


    //paramétrage des URLs
    const [searchParams] = useSearchParams();
    const [IDCollaborateur, setIDCollaborateur] = useState('');
    const [IDFormation, setIDFormation] = useState('');

    //chargement après une action (spinner)
    const [loading, setLoading] = useState(false);

    //navigation vers d'autres pages
    const navigate = useNavigate()

    //à l'ouverture de la page
    useEffect(() => {
            //récupère l'ID courant du collaborateur connecté
            const ID = searchParams.get('id');
            setIDCollaborateur(ID);
            
            const IDFormation = searchParams.get('idform');
            setIDFormation(IDFormation);

            //charge les données générales de la page
            loadData(IDFormation);

        }, []);
    

    //remplit les infos du collaborateur (Nom Prenom Emploi Agence) dans la partie header
    //l'appel se fait à l'ouverture de la page dans le UseEffect
    const loadData = async (IDFormation) => {
        setLoading(true);
        try{
            const res = await fetch('http://localhost:5000/api/formation/liste/future', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    IDFormation : IDFormation
                })
            });

            const data = await res.json();
        
            if (res.ok) {
                setCollaborateurs(data);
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


    return(
        <div className='Page_ListeFormations_Futures-root'>
            <div className='header'>
                <div className='header-titre'>
                    <h1 className='titre'>Formation future</h1>
                </div>
                <div className='container-bouton'>
                    <button className='bouton'>Ajouter des participants</button>
                    <button className='bouton'>Relancer les collaborateur</button>
                </div>
            </div>
            <div className='main'>
                <h2 className='titre'>Liste des personnes inscrites</h2>
                <table className='table-data'>
                    <thead>
                        <tr>
                            <th scope="col" className="table-col-Index"></th>
                            <th scope="col" className="table-col-Description">Nom/Prénom</th>
                            <th scope="col" className="table-col-Fonction">Fonction</th>
                            <th scope="col" className="table-col-Statut">Statut</th>
                            <th scope="col" className="table-col-Icone"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {Collaborateurs.map((collab, index) =>(
                            <Item_Liste_Formations_Futures
                                key={index}
                                Index={index}
                                IDParticipant={collab.IDParticipant}
                                IDCollaborateur={collab.IDCollaborateur}
                                IDFormation={collab.IDFormation}
                                Description={collab.DescriptionCollaborateur}
                                Fonction={collab.FonctionCollaborateur}
                                Statut={collab.EstInscritParticipant}
                            />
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
export default FormationFuture;