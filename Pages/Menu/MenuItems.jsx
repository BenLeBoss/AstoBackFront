import React from 'react';

//composant de la barre de navigation à gauche de la page menu
function MenuItem({ onClick, IconComponent, label, href = "#" , classNameIcon ="", isActive}) {

  return (
    <li className='selected' onClick={onClick}>
      <a href={href} className={isActive ? 'active-link' : ''}>
        <IconComponent className={classNameIcon}/>
        <p>{label}</p>
      </a>
    </li>
  );
}

export default MenuItem;
