import { useEffect, useState, useRef , Fragment} from 'react';
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom';

import '../../styles/Formations/Page_Recap_EnvoiConvocationFormation.css'
import Recap_EnvoiConvoc_Item from './Item_Recap_EnvoiConvoc';

function Recap_EnvoiConvocationFormation(){

    //paramétrage des URLs
    const [searchParams] = useSearchParams();
    const [IDCollaborateur, setIDCollaborateur] = useState('');

    const navigate = useNavigate()

    //chargement après une action (spinner)
    const [loading, setLoading] = useState(false);

    //infos collabs 
    const [IDsCollaborateursConvoques, setIDsCollaborateursConvoques] = useState([]);
    const [Categorie, setCategorie] = useState('');
    const [IDsMailAgenceCollaborateurs, setIDsMailAgenceCollaborateurs] = useState([]);


    //à l'ouverture de la page
    useEffect(() => {
            //récup les ids nécessaires dans l'URL
            const ID = searchParams.get('id');
            setIDCollaborateur(ID);

            const Categorie = searchParams.get('CategorieFormation');
            setCategorie(Categorie);

            const IDCollabs = searchParams.get('IDsCollaborateurs');
            if (IDCollabs){
                const idsArray = IDCollabs.split(",").map(id => Number(id));
                setIDsCollaborateursConvoques(idsArray);
                console.log(idsArray);
                loadData(idsArray);
            } else {
                setIDsCollaborateursConvoques([]);
            }
            
    }, []);
    
    

    //l'appel se fait à l'ouverture de la page dans le UseEffect
    const loadData = async (IDsCollaborateurs) => {
        setLoading(true);
        try{
            const res = await fetch('http://localhost:5000/api/formation/creation/recap', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    tabCollaborateurIDs: IDsCollaborateurs
                })
            });

            const data = await res.json();
        
            if (res.ok) {
                console.log(data);
                setIDsMailAgenceCollaborateurs(data);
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

    //au clic sur le bouton 'Revenir au menu principal'
    const BackToMenu = () => {
        const param1 = new URLSearchParams({id : IDCollaborateur});
        navigate(`/menu?${param1.toString()}`);
    }

    //au clic sur le bouton 'Créer une nouvelle formation'
    const BackToNewFormation = () => {
        const param1 = new URLSearchParams({id : IDCollaborateur});
        navigate(`/formation/creation?${param1.toString()}`);
    }

    return(
        <div className='Page_Recap_EnvoiConvocationFormation-root'>
            <div className='header'>
                <div className='header-titre'>
                    <h1>Récapitulatif des convocations envoyées</h1>
                </div>
                <div className='container-label'>
                    <p className='header-label'>Les personnes qui ont été convoquées à cette Formation {Categorie || ''} sont : </p>
                </div>
            </div>
            <div className='main'>
                <table className='table-data-recap'>
                    <thead>
                        <tr>
                            <th scope='col' className='table-col-Index'></th>
                            <th scope='col' className='table-col-Description'>Description</th>
                            <th scope='col' className='table-col-Mail'>Mail</th>
                            <th scope='col' className='table-col-Ville'>Ville</th>
                        </tr>
                    </thead>
                    
                    <tbody>
                        {IDsMailAgenceCollaborateurs.map((collab, index) => (
                            <Recap_EnvoiConvoc_Item
                                key={collab.ID}
                                Index={index+1}
                                Description={collab.Description}
                                Mail={collab.Mail}
                                Agence={collab.DescriptionAgence}
                            />
                        ))}
                       
                    </tbody>
                </table>
                <div className="main-buttons">
                    <button className='btn-navigate-tab'  onClick={BackToNewFormation} > Créer une nouvelle formation </button>
                    <button className='btn-navigate-tab' onClick={BackToMenu} > Revenir au menu principal</button>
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
export default Recap_EnvoiConvocationFormation;