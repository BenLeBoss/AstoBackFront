import React, { Component } from "react";

//composant de la partie 'bottom', sous forme de bulle 
class SousMenu_Lien extends Component {

    render(){
        const { Icone, titre, label_description, EvenementOnClick} = this.props;
        
        return (
            <div className="SousMenu_Bulle">
                <Icone className="SousMenu_Icon" />
                <h3 className="SousMenu_Titre">{titre}</h3>
                <label className="SousMenu_LabelDescription">{label_description}</label>
                <label className="SousMenu_LabelCliquable" onClick={EvenementOnClick}>Voir les détails</label>
            </div>
        )
    }
}

export default SousMenu_Lien;