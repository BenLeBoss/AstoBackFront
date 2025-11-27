
//1er onglet de création de formation
function Rendu1({categorie, setCategorie, Theme, ThemeSelectionne, handleChangeTheme, isThemeDisabled, jour, setJour, mois, handleMoisChange, moisList, joursDuMois, annee, setAnnee, heure, setHeure, minute, setMinute, 
        estObligatoire, setEstObligatoire, dureeHeure, setDureeHeure, dureeMinute, setDureeMinute, ChampsRemplis_Rendu1, effacerChampsNonSaisie}){

    return (
                <div className='main-rendu1'>
    
                    <label className='label label-type-formation'>Type de formation</label>
                    <div className='container-liste-type'>
                        <select name="type_formation" className={`liste liste-type-formation ${ChampsRemplis_Rendu1?.categorie? 'input-red' : ''}`} value={categorie} onChange={(e) => {setCategorie(e.target.value); effacerChampsNonSaisie(1, 'categorie');}}>
                                        <option value="null">Choisir la catégorie</option>
                                        <option value="Integration">Intégration</option>
                                        <option value="Conformite">Conformité</option>
                                        <option value="Gestion">Gestion</option>
                                        <option value="Fiscalite">Fiscalité</option> 
                                        <option value="Commerciale">Commerciale</option> 
                                        <option value="Data_o2s">Data O2S</option> 
                                        <option value="Partenaire">Partenaire</option> 
                                        <option value="Cif">CIF</option> 
                                        <option value="Immobilier">Immobilier</option> 
                        </select>
    
                        <select name="theme_formation" className={`liste liste-theme-formation ${ChampsRemplis_Rendu1?.theme? 'input-red' : ''}`} disabled={isThemeDisabled} value={ThemeSelectionne} onChange={(e) => {handleChangeTheme(e); effacerChampsNonSaisie(1, 'theme');}}>
                                        <option value="null">Choisir le thème</option>
                                        {Theme.map((elt) => (
                                            <option key={elt.ID} value={elt.Description} data-id={elt.ID}>{elt.Description}</option>
                                        ))} 
                        </select>
                    </div>
    
                    <label className='label label-type-formation'>Date et heure</label>
                    <div className='container-date-heure'>
                        <div className='Date'>
                            <select className='liste-date liste-jours' value={jour} onChange={(e) => setJour(parseInt(e.target.value))}>
                                {joursDuMois.map((d) => (
                                    <option key={d} value={d}>
                                        {d}
                                    </option>
                                ))}
                            </select>
        
                            <select className='liste-date liste-mois' value={mois} onChange={handleMoisChange}>
                                {moisList.map((mois, index) => (
                                    <option key={index} value={index}>
                                        {mois.nom}
                                    </option>
                                ))}
                            </select>
        
                            <input type="text" className={`date-annee ${ChampsRemplis_Rendu1?.annee? 'input-red' : ''}`} inputMode="numeric" value={annee} onChange={(e) => {setAnnee(e.target.value); effacerChampsNonSaisie(1, 'annee');}} placeholder="Année" maxLength={4} pattern="\d{0,4}"/>

                        </div>
                        <div className='Heure'>
                            <input type="text" className={`date-heure ${ChampsRemplis_Rendu1?.heure? 'input-red' : ''}`} inputMode="numeric" name="heure" value={heure} onChange={(e) => {setHeure(e.target.value); effacerChampsNonSaisie(1, 'heure');}} placeholder="Heure" maxLength={2} pattern="\d{0,2}"/>
                            <label className='label-h'>H</label>
                            <input type="text" className={`date-minute ${ChampsRemplis_Rendu1?.minute? 'input-red' : ''}`} inputMode="numeric" name="minute" value={minute} onChange={(e) => {setMinute(e.target.value); effacerChampsNonSaisie(1, 'minute');}} placeholder="Minutes" maxLength={2} pattern="\d{0,2}"/>
                        </div>
                    </div>
                    
                    <div className="container-checkbox">
                        <input type="checkbox" className="checkbox-obligatoire" name="EstObligatoire" checked={estObligatoire} onChange={(e) => setEstObligatoire(e.target.checked)}/>
                        <label htmlFor="EstParti">Est obligatoire</label>
                    </div>

                    <label className='label label-duree'>Durée</label>
                    <div className='Duree'>
                        <input type="text" className={`duree-heure ${ChampsRemplis_Rendu1?.duree_heure? 'input-red' : ''}`} inputMode="numeric" name="duree-heure" value={dureeHeure} onChange={(e) => {setDureeHeure(e.target.value); effacerChampsNonSaisie(1, 'duree_heure');}} placeholder="Heure" maxLength={2} pattern="\d{0,2}"/>
                        <label className='label-h'>H</label>
                        <input type="text" className={`duree-minute ${ChampsRemplis_Rendu1?.duree_minute? 'input-red' : ''}`} inputMode="numeric" name="duree-minute" value={dureeMinute} onChange={(e) => {setDureeMinute(e.target.value); effacerChampsNonSaisie(1, 'duree_minute');}} placeholder="Minutes" maxLength={2} pattern="\d{0,2}"/>
                        
                    </div>
    
                </div>
            );
}
export default Rendu1;