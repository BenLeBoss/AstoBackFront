
function Tableau_Collaborateurs_Agence({ Numero, Description, Fonction, Agence, onClickCheckboxes, IDCollab, checked, ChampsRemplis_Rendu4, effacerChampsNonSaisie}){

    return(
        <tr>
            <td><input type="checkbox" onChange={(e) => {onClickCheckboxes(IDCollab, e.target.checked); effacerChampsNonSaisie(4, 'tab_checkboxes');}} checked={checked} className={`checkbox checkbox-table-collaborateur ${ChampsRemplis_Rendu4?.tab_checkboxes? 'input-red' : ''}`} name="secteurcv_finance"/></td>
            <th scope="row">{Description}</th>
            <td>{Fonction}</td>
            <td>{Agence}</td>
        </tr>
    );
}
export default Tableau_Collaborateurs_Agence;