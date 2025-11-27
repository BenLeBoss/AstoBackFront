

function Recap_EnvoiConvoc_Item({Index, Description, Mail, Agence }){
    //afficher la cellule formation ou non, et faire un rowspan dessus si on l'affiche
    return(
        <tr>
            <td className='table-data-col-index'>{Index}</td>
            <th scope="row" className='table-data-col-description'>{Description}</th>
            <td className='table-data-col-mail'>{Mail}</td>
            <td className='table-data-col-agence'>{Agence}</td>
        </tr>
    );
}
export default Recap_EnvoiConvoc_Item;