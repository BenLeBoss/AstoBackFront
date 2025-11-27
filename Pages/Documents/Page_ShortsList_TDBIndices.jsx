import { useEffect, useState, useRef , Fragment} from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

import '../../styles/Documents/Pages_Documents.css'


function ShortList_TdBIndices(){


    //paramétrage des URLs
    const [searchParams] = useSearchParams();
    const [IDCollaborateur, setIDCollaborateur] = useState('');

    //chargement après une action (spinner)
    const [loading, setLoading] = useState(false);


    //à l'ouverture de la page
    useEffect(() => {
            //récupère l'ID courant du collaborateur connecté
            const ID = searchParams.get('id');
            setIDCollaborateur(ID);
            
            //charge les données générales de la page
            //loadData();

        }, []);
    

    //remplit les infos du collaborateur (Nom Prenom Emploi Agence) dans la partie header
    //l'appel se fait à l'ouverture de la page dans le UseEffect
    const loadData = async () => {
        setLoading(true);
        try{
            const res = await fetch('http://localhost:5000/api/menu', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    //TODO
                })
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
        <div className='Page_Documents-root'>
            <div className='header'>
                <div className='header-titre'>
                    <h1>Short-lists et tableau de bord des indices</h1>
                </div>
                <div className='header-boutons'>
                    <button className='boutons bouton-Ajouter'>Ajouter</button>
                    <button className='boutons bouton-Modifier'>Modifier</button>
                    <button className='boutons bouton-Supprimer'>Supprimer</button>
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
export default ShortList_TdBIndices;