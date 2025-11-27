import traceback
from flask import Flask, Blueprint, jsonify, request, current_app
from app.BDD.database import get_Database_connection
#from ...BDD.database import get_Database_connection
from mysql.connector import Error


recap_envoiconvocation_bp = Blueprint('recap_envoiconvocation', __name__)
@recap_envoiconvocation_bp.route('/formation/creation/recap', methods = ['POST', 'OPTIONS'])
def recap_envoiconvocation():
        
    try:

        if request.method == 'OPTIONS':
            return '', 200 #requete preflight

        data = request.get_json()
        if data is None:
            return jsonify({"error" : "Aucun JSON reçu"}),400
        
        tableau_Collaborateur_IDs_recu = data.get('tabCollaborateurIDs')
        
        conn = None
        cursor = None

        try : 

            conn = get_Database_connection()
            if not conn:
                return jsonify({'error':'Erreur de connexion à la base de données'}),500

            cursor = conn.cursor()
            
            # en fonction du nombre d'éléments présents dans le tableau d'IDs reçus
            # on construit la requête en fonction des marqueurs de substitution/placeholder (%s) et de la taille du tableau tableau_Collaborateur_IDs_recu
            placeholder = ', '.join(['%s'] * len(tableau_Collaborateur_IDs_recu))


            requete = f"""
                        SELECT c.ID, c.description, c.mail, a.description 
                        FROM tcollaborateur c 
                        JOIN tagence a on c.IDAgence = a.ID 
                        WHERE c.EstParti = false 
                        AND c.id in ({placeholder})
                        ORDER BY c.description;
                    """

            cursor.execute(requete, tuple(tableau_Collaborateur_IDs_recu))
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
            {"ID": collab[0], "Description": collab[1], "Mail": collab[2], "DescriptionAgence": collab[3]}
            for collab in collaborateurs
        ]

        return jsonify(collaborateurs_liste), 200

    except Error as e:
        return jsonify({"message": "Erreur lors de la récupération de données de la base", "erreur": str(e)}), 500
    
    except Exception as e:
        traceback.print_exc()
        return jsonify({"message": "Erreur inattendue", "erreur": str(e)}), 500