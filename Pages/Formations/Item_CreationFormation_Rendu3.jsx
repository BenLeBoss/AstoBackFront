
//3e onglet de création de formation
function Rendu3({ checkedMaster, onChangeMaster, checkedChildren, onChangeChild, checkboxesChildrenIdDescriptionName, checkboxesNamesNew,
                    checkedMasterParis, checkedMasterNord, checkedMasterNordOuest, checkedMasterNordEst, checkedMasterGrandLyon, checkedMasterSudEst, checkedMasterSudOuestTerre, checkedMasterSudOuestMer, 
                    checkedMasterLaReunion, checkedMasterCV, checkedMasterKara, checkedMasterMandataires, checkedMasterPatriam, checkedMasterFipagest, checkedMasterParisii, checkedMasterSynergie,
                    ChampsRemplis_Rendu3, effacerChampsNonSaisie}){



    const gauche = checkboxesChildrenIdDescriptionName.slice(0, 11);
    const milieuGauche = checkboxesChildrenIdDescriptionName.slice(11, 22);
    const milieuDroite = checkboxesChildrenIdDescriptionName.slice(22, 33);
    const droite = checkboxesChildrenIdDescriptionName.slice(33);

    //création des checkboxes enfants
    const RenderCheckboxes = (items, NomDiv) => (
        <div className={NomDiv}>
            {items.map((bureau) => (
                <div key={bureau.ID} className="checkbox-public-label">
                <input
                    type="checkbox"
                    className={`checkbox checkbox-${bureau.Description.toLowerCase()}  ${ChampsRemplis_Rendu3?.container_checkboxes? 'input-red' : ''}`}
                    name={bureau.Description.toLowerCase()}
                    checked={checkedChildren[bureau.Description.toLowerCase()] ?? false}
                    onChange={(e) => {onChangeChild(bureau, e.target.checked); effacerChampsNonSaisie(3, 'container_checkboxes');}}
                />
                <label className='label-checkbox' htmlFor={bureau.Description.toLowerCase()}>{reformerChaine(bureau.Description)}</label>
                </div>
            ))}
        </div>
    );

    //enlève les '_' des labels checkboxes
    const reformerChaine = (chaine) => {
        if (chaine.includes("_")){
            while (chaine.includes("_")){
                chaine = chaine.replace("_", " ");
            }  
        }
        return chaine;
    }



    return (
            <div className='main-rendu3'>

                <label className="label label-bureau">Secteurs</label>
                <div className='container-tous'>
                    <input type="checkbox" className="checkbox checkbox-tous" name="tous" checked={checkedMaster} onChange={() => onChangeMaster('tous')}/>
                    <label className='label-checkbox' htmlFor="tous">Tous les bureaux</label>
                </div>

                <div className="container-label-bureaux">

                    <div className="container-label-titre">
                        <div className="astoria">
                            <label className='label-astoria'>Astoria Finance</label>
                        </div>
                        <div className="insinia">
                            <label className='label-insinia'>Insinia Groupe</label>
                        </div>
                        <div className="courtage">
                            <label className='label-courtage'>Astoria Courtage</label>
                        </div>
                    </div>

                    <div className="container-bureaux">
                        <div className="container-bureau-astoria">
                            <div className="astoria-gauche">
                                <div className="checkbox-public-label">
                                    <input type="checkbox" className="checkbox checkbox-cv-finance" name="secteurcv_finance" checked={checkedMasterCV} onChange={() => onChangeMaster('cv')}/>
                                    <label className='label-checkbox' htmlFor="cv_finance">CV FINANCE</label>
                                </div>
                                <div className="checkbox-public-label">
                                    <input type="checkbox" className="checkbox checkbox-lyon" name="secteurlyon" checked={checkedMasterGrandLyon} onChange={() => onChangeMaster('grandlyon')}/>
                                    <label className='label-checkbox' htmlFor="lyon">GRAND LYON</label>
                                </div>
                                <div className="checkbox-public-label">
                                    <input type="checkbox" className="checkbox checkbox-kara" name="secteurkara" checked={checkedMasterKara} onChange={() => onChangeMaster('kara')}/>
                                    <label className='label-checkbox' htmlFor="kara">KARA FINANCES</label>
                                </div>
                                <div className="checkbox-public-label">
                                    <input type="checkbox" className="checkbox checkbox-reunion" name="secteurreunion" checked={checkedMasterLaReunion} onChange={() => onChangeMaster('lareunion')}/>
                                    <label className='label-checkbox' htmlFor="reunion">LA REUNION</label>
                                </div>
                            </div>
                            <div className="astoria-milieu">
                                <div className="checkbox-public-label">
                                    <input type="checkbox" className="checkbox checkbox-nord" name="secteurnord" checked={checkedMasterNord} onChange={() => onChangeMaster('nord')}/>
                                    <label className='label-checkbox' htmlFor="nord">NORD</label>
                                </div>
                                <div className="checkbox-public-label">
                                    <input type="checkbox" className="checkbox checkbox-nordest" name="secteurnordest" checked={checkedMasterNordEst} onChange={() => onChangeMaster('nordest')}/>
                                    <label className='label-checkbox' htmlFor="nordest">NORD-EST</label>
                                </div>
                                <div className="checkbox-public-label">
                                    <input type="checkbox" className="checkbox checkbox-nordouest" name="secteurnordouest" checked={checkedMasterNordOuest} onChange={() => onChangeMaster('nordouest')}/>
                                    <label className='label-checkbox' htmlFor="nordouest">NORD-OUEST</label>
                                </div>
                                <div className="checkbox-public-label">
                                    <input type="checkbox" className="checkbox checkbox-paris" name="secteurparis" checked={checkedMasterParis} onChange={() => onChangeMaster('paris')}/>
                                    <label className='label-checkbox' htmlFor="paris">PARIS</label>
                                </div>
                            </div>
                            <div className="astoria-droit">
                                <div className="checkbox-public-label">
                                    <input type="checkbox" className="checkbox checkbox-sudest" name="secteursudest" checked={checkedMasterSudEst} onChange={() => onChangeMaster('sudest')}/>
                                    <label className='label-checkbox' htmlFor="sudest">SUD-EST</label>
                                </div>
                                <div className="checkbox-public-label">
                                    <input type="checkbox" className="checkbox checkbox-sudouestmer" name="secteursudouestmer" checked={checkedMasterSudOuestMer} onChange={() => onChangeMaster('sudouestmer')}/>
                                    <label className='label-checkbox' htmlFor="sudouestmer">SUD-OUEST Mer</label>
                                </div>
                                <div className="checkbox-public-label">
                                    <input type="checkbox" className="checkbox checkbox-sudouestterre" name="secteursudouestterre" checked={checkedMasterSudOuestTerre} onChange={() => onChangeMaster('sudouestterre')}/>
                                    <label className='label-checkbox' htmlFor="sudouestterre">SUD-OUEST Terre</label>
                                </div>
                            </div>
                        </div>

                        <div className="container-bureau-insinia">
                            <div className="insinia">
                                <div className="checkbox-public-label">
                                    <input type="checkbox" className="checkbox checkbox-fipagest" name="secteurfipagest" checked={checkedMasterFipagest} onChange={() => onChangeMaster('fipagest')}/>
                                    <label className='label-checkbox' htmlFor="fipagest">FIPAGEST</label>
                                </div>
                                <div className="checkbox-public-label">
                                    <input type="checkbox" className="checkbox checkbox-parisii" name="secteurparisii" checked={checkedMasterParisii} onChange={() => onChangeMaster('parisii')}/>
                                    <label className='label-checkbox' htmlFor="parisii">PARISII</label>
                                </div>
                                <div className="checkbox-public-label">
                                    <input type="checkbox" className="checkbox checkbox-patriam" name="secteurpatriam" checked={checkedMasterPatriam} onChange={() => onChangeMaster('patriam')}/>
                                    <label className='label-checkbox' htmlFor="patriam">PATRIAM</label>
                                </div>
                                <div className="checkbox-public-label">
                                    <input type="checkbox" className="checkbox checkbox-synergie" name="secteursynergie" checked={checkedMasterSynergie} onChange={() => onChangeMaster('synergie')}/>
                                    <label className='label-checkbox' htmlFor="synergie">SYNERGIE CONSEIL</label>
                                </div>
                            </div>
                        </div>

                        <div className="container-bureau-courtage">
                            <div className="courtage">
                                <div className="checkbox-public-label">
                                    <input type="checkbox" className="checkbox checkbox-mandataire" name="secteurmandataire" checked={checkedMasterMandataires} onChange={() => onChangeMaster('mandataires')}/>
                                    <label className='label-checkbox' htmlFor="mandataire">MANDATAIRES</label>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>


                <label className="label label-agence">Agences</label>
                <div className="container-agences">
                    {RenderCheckboxes(gauche, "gauche")}
                    {RenderCheckboxes(milieuGauche, "milieu-gauche")}
                    {RenderCheckboxes(milieuDroite, "milieu-droit")}
                    {RenderCheckboxes(droite, "droit")}
                    
                </div>
            </div>
        );
}
export default Rendu3;