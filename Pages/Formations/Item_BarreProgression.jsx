
const ProgressBar = ({ step , totalEtape}) => {
    //calcul la progression de la barre en %
    const progress = (step / totalEtape) * 100;

    return (
        <div className="main-progress">
            <div className="main-progress-bar-incompleted">
                <div className="main-progress-bar-completed"
                    style={{ width: `${progress}%` }} />
                </div>
            <p>{step + 1} sur {totalEtape}</p>
        </div>
    );
};

export default ProgressBar;
