from flask import Flask, Blueprint, jsonify, request, current_app
from app.BDD.database import get_Database_connection
#from ...BDD.database import get_Database_connection
from mysql.connector import Error


inscription_formation_frontend_bp = Blueprint('inscriptionformation_frontend', __name__)
@inscription_formation_frontend_bp.route('/formation/inscription', methods = ['POST', 'OPTIONS'])
def Inscription_Formation_Collaborateur():
        
    try:

        if request.method == 'OPTIONS':
            return '', 200 #requete preflight

        data = request.get_json()
        if data is None:
            return jsonify({"error" : "Aucun JSON reçu"}),400
        

        idCollaborateur_recu = data.get('IDCollaborateur')
        idFormation_recu = data.get('IDFormation')
        

        conn = None
        cursor = None

        try : 

            conn = get_Database_connection()
            if not conn:
                return jsonify({'error':'Erreur de connexion à la base de données'}),500

            cursor = conn.cursor()
            #requête composée
            requete = """
                        select * from tparticipantformation where IDCollaborateur = %s and IDFormation = %s;
                    """
            
            cursor.execute(requete, (idCollaborateur_recu, idFormation_recu))
            collaborateur = cursor.fetchone()
        
        finally: 
            if cursor :
                cursor.close()
            if conn:
                conn.close()
            
       #si aucun résultat
        if not collaborateur:
            return jsonify({"message": "Mauvais champs reçu ou requête invalide"}), 400

        return jsonify({"message" : "Connexion réussie", "ID" : str(collaborateur[0]), "IDFormation" : str(collaborateur[1]), "IDCollaborateur": str(collaborateur[2]),
                        "EstInscrit" : str(collaborateur[3]), "ARepondu": collaborateur[6]}),200

    except Error as e:
        return jsonify({"message": "Erreur lors de la récupération de données de la base", "erreur": str(e)}), 500
    
    except Exception as e:
        return jsonify({"message": "Erreur inattendue", "erreur": str(e)}), 500
    