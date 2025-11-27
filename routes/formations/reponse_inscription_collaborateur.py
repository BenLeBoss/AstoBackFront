from flask import Flask, Blueprint, jsonify, request, current_app
from app.BDD.database import get_Database_connection
#from ...BDD.database import get_Database_connection
from mysql.connector import Error


reponse_inscription_collaborateur_bp = Blueprint('reponse_inscription_collaborateur', __name__)
@reponse_inscription_collaborateur_bp.route('/formation/reponse', methods = ['POST', 'OPTIONS'])
def reponse_inscription_collaborateur():
        
    try:

        if request.method == 'OPTIONS':
            return '', 200 #requete preflight

        data = request.get_json()
        if data is None:
            return jsonify({"error" : "Aucun JSON reçu"}),400
        

        idCollaborateur_recu = data.get('idCollaborateur')
        idFormation_recu = data.get('idFormation')
        estInscrit_recu = data.get('estInscrit')
        

        conn = None
        cursor = None

        try : 

            conn = get_Database_connection()
            if not conn:
                return jsonify({'error':'Erreur de connexion à la base de données'}),500

            cursor = conn.cursor()
            
            requete = """
                        UPDATE tparticipantformation
                        SET EstInscrit = %s, ARepondu = true
                        WHERE IDCollaborateur = %s and IDFormation = %s;
                    """
            
            valeurs = (estInscrit_recu, idCollaborateur_recu, idFormation_recu)

            cursor.execute(requete, valeurs)
            conn.commit()

        
        finally: 
            if cursor :
                cursor.close()
            if conn:
                conn.close()
            
        return jsonify({"message": "Participant ajouté avec succès"}), 201 
    
    except Error as e:
        return jsonify({"message": "Erreur lors de l'insertion en base de l'ajout d'élément", "erreur": str(e)  }), 500

    except Exception as e:
        return jsonify({"message": "Erreur inattendue", "erreur": str(e)}), 500
    