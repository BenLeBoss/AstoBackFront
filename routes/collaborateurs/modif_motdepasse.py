from flask import Blueprint, jsonify, request
from app.BDD.database import get_Database_connection
from mysql.connector import Error

# Création du blueprint
modif_MDP_bp = Blueprint('modif_mdp', __name__)

# Définition d'une route dans ce blueprint
@modif_MDP_bp.route('/collaborateur/modif_mdp', methods=['POST', 'OPTIONS'])
def auth():
    
    try:
        if request.method == 'OPTIONS':
            return '', 200  # Répondre OK à la requête preflight
            
        data = request.get_json()
        if data is None:
            return jsonify({"error" : "Aucun JSON reçu"}),400
        else :
            IDCollaborateur = data.get('id')
            NouvMotDePasse = data.get('nouveauMotDePasse')

        if any(x is None for x in [IDCollaborateur, NouvMotDePasse]):
            return jsonify({"error": "Tous les champs sont requis"}), 400

        
        conn = None
        cursor = None

        try : 

            conn = get_Database_connection()
            if not conn:
                return jsonify({"error" : "Erreur de connexion à la base de données"}),500
            

            cursor = conn.cursor()
            requete = "UPDATE tcollaborateur SET MDP_Outils=%s WHERE ID=%s"
            cursor.execute(requete, (NouvMotDePasse, IDCollaborateur,))
                
            conn.commit()
        
        finally: 
            if cursor :
                cursor.close()
            if conn:
                conn.close()

        return jsonify({"message" : "Réussite de la modification"}),200
    
    except Error as e:
        return jsonify({"message": "Erreur lors de l'insertion en base de la modification d'élément", "erreur": str(e)  }), 500

    except Exception as e:
        return jsonify({"message": "Erreur inattendue", "erreur": str(e)}), 500