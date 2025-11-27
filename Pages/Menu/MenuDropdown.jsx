
//composant du menu déroulant de la page menu (icone paramètres)
function DropdownItem({text, link, EvenementOnClick}){
    return(
        <li className="dropdownItem" onClick={EvenementOnClick}>
            {/*<IconComponent className="dropdownicon"/>*/}
            <a>{text}</a>
        </li>
    )
}
export default DropdownItem;