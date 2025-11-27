import { useEffect, useState, useRef , Fragment} from 'react';
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom';

import '../../styles/Formations/Page_InscriptionFormation_Collaborateurs.css'

function InscriptionFormation_Collaborateurs(){

    //paramétrage des URLs
    const [searchParams] = useSearchParams();
    const [IDCollaborateur, setIDCollaborateur] = useState('');
    const [IDFormation, setIDFormation] = useState('');

    const navigate = useNavigate()

    //chargement après une action (spinner)
    const [loading, setLoading] = useState(false);


    //info de si le collaborateur a déjà répondu  par oui/non précedemment
    const [ARepondu, setARepondu] = useState(false);

    //à l'ouverture de la page
    useEffect(() => {

            //récup les ids nécessaires dans l'URL
            const IDCollaborateur = searchParams.get('idCollaborateur');
            setIDCollaborateur(IDCollaborateur);

            const IDFormation = searchParams.get('idFormation');
            setIDFormation(IDFormation);
            
            loadData(IDCollaborateur, IDFormation);
    }, []);
    
    

    //l'appel se fait à l'ouverture de la page dans le UseEffect
    const loadData = async (IDCollaborateur, IDFormation) => {
        try{
            setLoading(true);
            const res = await fetch('http://localhost:5000/api/formation/inscription', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    IDCollaborateur: IDCollaborateur, 
                    IDFormation: IDFormation
                })
            });

            const data = await res.json();
        
            if (res.ok) {
                setARepondu(data.ARepondu);
                console.log(data);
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



    //renvoie les résultats de participation/inscription à la base
    const sendResult = async(EstInscrit) => {
        try{
            setLoading(true);
            const res = await fetch('http://localhost:5000/api/formation/reponse', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    idCollaborateur: IDCollaborateur,
                    idFormation: IDFormation,
                    estInscrit: EstInscrit
                })
            });

            const data = await res.json();
        
            if (res.ok) {
                setARepondu(1);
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


    //l'utilisateur a cliqué sur oui
    const VaParticiper = () => {
        console.log('oui');
        sendResult(true);
    }

    //l'utilisateur a cliqué sur non
    const NeVaPasParticiper = () => {
        console.log('non');
        sendResult(false);
    }


    return(
        <div className='Page_InscriptionFormation_Collaborateur-root'>
            <div className='main'>
                {ARepondu === 1 &&  (
                    <div className='container'>
                            <h2>Votre réponse a bien été envoyée !</h2>
                        </div>
                    )
                }
                {ARepondu === 0 && (
                    <div className='container'>
                        <h2>Je participe à la formation : </h2>
                        <div className="container-btn">
                            <button className='btn' onClick={VaParticiper}> OUI</button>
                            <button className='btn' onClick={NeVaPasParticiper}> NON</button>
                        </div>
                    </div>
                    )
                }
                
            </div>


            {loading && (
                    <div className="loading-overlay">
                        <div className="spinner"></div>
                    </div>
            )}
        </div>
        
    );
}
export default InscriptionFormation_Collaborateurs;