from flask import Flask, Blueprint, jsonify, request, current_app
from app.BDD.database import get_Database_connection
#from ...BDD.database import get_Database_connection
from mysql.connector import Error


getParticipantsFormationFromFormation_bp = Blueprint('getparticipantsformationfromformation_bp', __name__)
@getParticipantsFormationFromFormation_bp.route('/formation/liste/future', methods = ['POST', 'OPTIONS'])
def liste_collaborateurFromFonctionAgence():
        
    try:

        if request.method == 'OPTIONS':
            return '', 200 #requete preflight

        data = request.get_json()
        if data is None:
            return jsonify({"error" : "Aucun JSON reçu"}),400
        

        IDFormation_recu = data.get('IDFormation')

        conn = None
        cursor = None

        try : 

            conn = get_Database_connection()
            if not conn:
                return jsonify({'error':'Erreur de connexion à la base de données'}),500

            cursor = conn.cursor(dictionary=True)
            #requête composée
            requete = """
                        select pf.ID as IDParticipant,
                                c.ID as IDCollaborateur,
                                f.ID as IDFormation, 
                                c.Description as DescriptionCollaborateur,
                                c.FonctionDescription as FonctionCollaborateur,
                                pf.EstInscrit as EstInscritParticipant, 
                                pf.ARepondu as AReponduParticipant
                        from tparticipantformation pf
                        join tcollaborateur c on pf.IDCollaborateur = c.ID
                        join tformation f on pf.IDFormation = f.ID
                        where IDFormation = %s;
                    """                       

            cursor.execute(requete, (IDFormation_recu,))
            collaborateurs = cursor.fetchall()
        
        finally: 
            if cursor :
                cursor.close()
            if conn:
                conn.close()
            
       #si aucun résultat
        if not collaborateurs:
            return jsonify({"message": "Mauvais champs reçu ou requête invalide"}), 400
           
        collaborateurs_liste = [
            {"IDParticipant": collab["IDParticipant"], "IDCollaborateur": collab["IDCollaborateur"], "IDFormation": collab["IDFormation"], 
             "DescriptionCollaborateur": collab["DescriptionCollaborateur"], "FonctionCollaborateur": collab["FonctionCollaborateur"], 
             "EstInscritParticipant": collab["EstInscritParticipant"], "AReponduParticipant": collab["AReponduParticipant"]}
            for collab in collaborateurs
        ]

        return jsonify(collaborateurs_liste), 200

    except Error as e:
        return jsonify({"message": "Erreur lors de la récupération de données de la base", "erreur": str(e)}), 500
    
    except Exception as e:
        return jsonify({"message": "Erreur inattendue", "erreur": str(e)}), 500
    