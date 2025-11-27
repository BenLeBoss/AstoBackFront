

function RecapFormation_items({Formation, Theme, Date, Duree, Conformite, showFormationCell, rowSpan }){
    //afficher la cellule formation ou non, et faire un rowspan dessus si on l'affiche
    return(
        <tr>
            {showFormationCell && (
                <th scope="row" rowSpan={rowSpan}>{Formation}</th>
            )}
            {!showFormationCell && null}
            <td>{Theme}</td>
            <td className='table-data-col-date'>{Date}</td>
            <td>{Duree}</td>
            <td>{Conformite}</td>
        </tr>
    );
}
export default RecapFormation_items;