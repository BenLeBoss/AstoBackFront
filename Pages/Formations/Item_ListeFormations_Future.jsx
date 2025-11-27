

function Item_Liste_Formations_Futures ({IDParticipant, IDCollaborateur, IDFormation, Index, Description, Fonction, Statut}){

    return(
        <tr>
            <td className='table-data-col-Index'>{Index+1}.</td>
            <td className='table-data-col-Description'>{Description}</td>
            <td className='table-data-col-Fonction'>{Fonction}</td>
            <td className='table-data-col-Statut'>{Statut}</td>
        </tr>
    );
}export default Item_Liste_Formations_Futures;