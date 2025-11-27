
//2e onglet de création de formation
//implémentation d'une checkbox qui check tous les autres checkboxes
function Rendu2({formateur, formateurSelectionne, formateurOccasionnel, formateurOccasionnelListe, formateurOccasionnelSelectionne,  handleChangeFormateur, handleChangeFormateurOccasionnelInput,
    handleChangeFormateurOccasionnelListe, setFormateurOccasionnel, FormateurDisabled, FormateurOccasionnelInputDisabled, FormateurOccasionnelListeDisabled, estPresentiel, setEstPresentiel, estEnLigne, setEstEnLigne, estMixte, setEstMixte, 
    checkedMaster, checkboxesChildrenIdCodeDescription, onChangeChild, checkedRendu2Children,onChangeMaster, ChampsRemplis_Rendu2, effacerChampsNonSaisie}){


    const gauche = checkboxesChildrenIdCodeDescription.slice(0, 5);
    const droite = checkboxesChildrenIdCodeDescription.slice(5);

    //création des checkboxes enfants
    const RenderCheckboxes = (items, NomDiv) => (
        <div className={NomDiv}>
            {items.map((fonction) => (
                <div key={fonction.ID} className="checkbox-public-label">
                <input
                    type="checkbox"
                    className={`checkbox checkbox-${fonction.Description.toLowerCase()}`}
                    name={fonction.Code.toLowerCase()}
                    checked={checkedRendu2Children[fonction.Code.toLowerCase()] ?? false}
                    onChange={(e) => onChangeChild(fonction, e.target.checked)}
                />
                <label className='label-checkbox' htmlFor={fonction.Description.toLowerCase()}>{fonction.Description}</label>
                </div>
            ))}
        </div>
    );



    return (
            <div className='main-rendu2'>

                <label className='label label-Formateur'>Formateur-trice</label>
                <div className='container-liste-formateur'>
                    <select name="formateur" className={`liste liste-formateur ${ChampsRemplis_Rendu2?.formateur? 'input-red' : ''}`} value={formateurSelectionne} disabled={FormateurDisabled} onChange={(e) => { handleChangeFormateur(e); effacerChampsNonSaisie(2, 'formateur');}}>
                        <option value="null">Choisir un formateur</option>
                        {formateur.map((elt) => 
                            <option key={elt.ID} value={elt.Description} data-id={elt.ID}>{elt.Description}</option>
                        )}
                    </select>
                    <input type="text" className={`input-formateur-occasionnel ${ChampsRemplis_Rendu2?.formateurOccasionnel? 'input-red' : ''}`} value={formateurOccasionnel} disabled={FormateurOccasionnelInputDisabled} onChange={(e) => {handleChangeFormateurOccasionnelInput(e.target.value); effacerChampsNonSaisie(2, 'formateurOccasionnel');}} placeholder="NOM & Prénom si formateur occasionnel/externe   (il sera ajouté à la liste des formateurs)" />
                </div>
                <div className='container-liste-formateurexterne'>
                    <select name="formateurexterne" className={`liste liste-formateur-externe ${ChampsRemplis_Rendu2?.formateur? 'input-red' : ''}`} value={formateurOccasionnelSelectionne} disabled={FormateurOccasionnelListeDisabled} onChange={(e) => { handleChangeFormateurOccasionnelListe(e); effacerChampsNonSaisie(2, 'formateur');}}>
                        <option value="null">Choisir un formateur externe/occasionnel</option>
                        {formateurOccasionnelListe.map((elt) => 
                            <option key={elt.ID} value={elt.Description} data-id={elt.ID}>{elt.Description}</option>
                        )}
                    </select>
                </div>

                <label className='label label-checkboxes'>Lieu</label>
                <div className='container-checkboxes'>
                    <input type="checkbox" className={`checkbox checkbox-presentiel ${ChampsRemplis_Rendu2?.enPresentiel? 'checkbox-red' : ''}`} name="presentiel" checked={estPresentiel} onChange={(e) => {setEstPresentiel(e.target.checked); effacerChampsNonSaisie(2, 'enPresentiel');}}/>
                    <label className='label-checkbox' htmlFor="presentiel">En ligne</label>
                    <input type="checkbox" className={`checkbox checkbox-en-ligne ${ChampsRemplis_Rendu2?.enLigne? 'checkbox-red' : ''}`} name="en_ligne" checked={estEnLigne} onChange={(e) => {setEstEnLigne(e.target.checked); effacerChampsNonSaisie(2, 'enLigne');}}/>
                    <label className='label-checkbox' htmlFor="en_ligne">En présentiel</label>
                    <input type="checkbox" className={`checkbox checkbox-mixte ${ChampsRemplis_Rendu2?.mixte? 'checkbox-red' : ''}`} name="mixte" checked={estMixte} onChange={(e) => {setEstMixte(e.target.checked); effacerChampsNonSaisie(2, 'mixte');}}/>
                    <label className='label-checkbox' htmlFor="mixte">Mixte</label>
                </div>

                <label className='label label-public'>Public concerné</label>
                <div className='container-public'>
                    <div className='container-tous'>
                        <input type="checkbox" checked={checkedMaster} onChange={(e) => onChangeMaster(e.target.checked)} className="checkbox checkbox-tous" name="tous" />
                        <label className='label-checkbox' htmlFor="tous">Tous les collaborateurs</label>
                    </div>

                    <div className="container-gauche-droite">
                        
                        {RenderCheckboxes(gauche, 'container-gauche')}
                        {RenderCheckboxes(droite, 'container-droit')}

                        
                    </div>
                </div>
            </div>
        );
}
export default Rendu2;