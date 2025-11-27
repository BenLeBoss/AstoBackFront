
function Item_Liste_Formations ({ID, Index, TypeFormation, Theme, DateFormation, Duree, Lieu, EstObligatoire, OuvrirOnglet, Type}){

    return(
        <tr>
            <td className='table-data-col-Index'>{Index+1}.</td>
            <td className='table-data-col-TypeFormation'>{TypeFormation}</td>
            <td scope="row" className='table-data-col-Theme' onClick={() => OuvrirOnglet(ID, Type)}>{Theme}</td>
            <td className='table-data-col-DateFormation'>{DateFormation}</td>
            <td className='table-data-col-Duree'>{Duree}</td>
            <td className='table-data-col-EnLignePresentiel'>{Lieu}</td>
            <td className='table-data-col-EstObligatoire'>{EstObligatoire}</td>
        </tr>
    );
}export default Item_Liste_Formations;