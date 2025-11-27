
function Items_ListeDeroulante({Index, Theme, SousTheme1, SousTheme2, IconModify, EvenementClicBoutonModify, IconTrashCan, EvenementClicBoutonDelete}){

    return(
        <div className='composant'>
            <div className='composant-theme-soustheme'>
                <label className='label-index-composant-theme'>{Index}. {Theme}</label>
                <ul className='liste-soustheme-composant-theme'>
                    <li>{SousTheme1}</li>
                    <li>{SousTheme2}</li>
                </ul>
            </div>
            <div className='composant-icones'>
                <IconModify className='icon-modify' onClick={EvenementClicBoutonModify}/>
                <IconTrashCan className='icon-delete' onClick={EvenementClicBoutonDelete}/>
            </div>
        </div>
    );

}
export default Items_ListeDeroulante;