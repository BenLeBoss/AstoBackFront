import { useEffect, useState, useRef , Fragment} from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

import '../../styles/Formations/Page_ListeFormations_Passees.css'


function FormationPassee(){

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
            //loadData(IDFormation);

        }, []);
    

    //remplit les infos du collaborateur (Nom Prenom Emploi Agence) dans la partie header
    //l'appel se fait à l'ouverture de la page dans le UseEffect
    const loadData = async (IDFormation) => {
        setLoading(true);
        try{
            const res = await fetch('http://localhost:5000/api/formation/liste', {
                method: 'GET',
                headers: { 'Content-Type': 'application/json' }
            });

            const data = await res.json();
        
            if (res.ok) {
                //TODO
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
        <div className='Page_ListeFormations_Passees-root'>
            <div className='header'>
                <div className='header-titre'>
                    <h1 className='titre'>Formation passée</h1>
                </div>
            </div>
            <div className='main'>
            </div>


            {loading && (
                    <div className="loading-overlay">
                        <div className="spinner"></div>
                    </div>
            )}
        </div>
        
    );
}
export default FormationPassee;