import Tableau_Collaborateurs_Agence from "./Item_Tableau_Collaborateurs_Agence";

//4e onglet de création de formation
function Rendu4({Collaborateurs, nombreLignes, Table_Rendu4, CollaborateursIDs, onClickCheckboxMaster, onClickCheckboxes, someChecked, allChecked, 
                    ChampsRemplis_Rendu4, effacerChampsNonSaisie}){
    return(
        <div className='main-rendu4'>

            <label className="label label-collaborateur">Sélection des participants</label>
            <div className="conteneur-nblignes">
                    <label className="label-nbLignes">{nombreLignes || "0"} ligne(s)</label>
            </div>
            <div className="container-table">
                <table ref={Table_Rendu4} className="table-data-collaborateur">
                        <thead>
                            <tr>
                                <th scope="col" className="table-col-Checkbox">
                                    <input type="checkbox" className="checkbox" checked={allChecked} ref={el => {
                                            if (el) el.indeterminate = someChecked;
                                        }}
                                        onChange={onClickCheckboxMaster}
                                    />
                                </th>
                                <th scope="col" className="table-col-Description">Nom / Prénom</th>
                                <th scope="col" className="table-col-Fonction">Fonction</th>
                                <th scope="col" className="table-col-Agence">Agence</th>
                                <th scope="col" className="table-col-Icone"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {Collaborateurs.map((collab, index) => (
                                <Tableau_Collaborateurs_Agence 
                                    onClickCheckboxes={onClickCheckboxes}
                                    IDCollab={collab.ID}
                                    key={collab.ID} 
                                    Description={collab.Nom + " " + collab.Prenom}
                                    Fonction={collab.FonctionDescription} 
                                    Agence={collab.DescriptionAgence}
                                    checked={CollaborateursIDs.includes(collab.ID)} 
                                    ChampsRemplis_Rendu4={ChampsRemplis_Rendu4}
                                    effacerChampsNonSaisie={effacerChampsNonSaisie}
                                />
                            ))}
                        </tbody>
                </table>
            </div>
        </div>
    );
}export default Rendu4;