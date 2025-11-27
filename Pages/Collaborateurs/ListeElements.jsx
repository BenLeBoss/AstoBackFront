

function ListeElement({ Numero, Description, EvenementClicDescription, Niveau, Fonction, Agence, Icone, EvenementClicBoutonDelete}){

    return(
        <tr>
            <td>{Numero}</td>
            <th scope="row" onClick={EvenementClicDescription}>{Description}</th>
            <td>{Fonction}</td>
            <td>{Agence}</td>
            <td>{Niveau}</td>
            <td><Icone onClick={EvenementClicBoutonDelete} className="liste-element-Icone"/></td>
        </tr>
    );
}
export default ListeElement;