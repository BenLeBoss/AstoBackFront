from flask import Blueprint, jsonify, request
from app.BDD.database import get_Database_connection

# Création du blueprint
menu_bp = Blueprint('menu', __name__)

# Définition d'une route dans ce blueprint
@menu_bp.route('/api/menu', methods=['POST', 'OPTIONS'])
def auth():
    if request.method == 'OPTIONS':
        return '', 200  # Répondre OK à la requête preflight
        
    data = request.get_json()
    if data is None:
        return jsonify({"error" : "Aucun JSON reçu"})
    else :
        IDCollaborateur = data.get('IDCollab')

    conn = get_Database_connection()
    if not conn:
        return jsonify({"error" : "Erreur de connexion à la base de données"})
    

    cursor = conn.cursor()
    requete = "SELECT * FROM tcollaborateur c, tagence a WHERE c.ID = %s  and c.IDAgence = a.ID"
    cursor.execute(requete, (IDCollaborateur,))
    
    utilisateur = cursor.fetchone()
    conn.close()

    print(utilisateur)

    if utilisateur:
        return jsonify({"message" : "Récupération de données personnelles réussies", "IDCollaborateur" : str(utilisateur[0]), "description": utilisateur[1], "nom" : utilisateur[2], 
                        "prenom" : utilisateur[3], "fonctiondescription": utilisateur[4], "statut" : utilisateur[5], "telephone" : utilisateur[6], "email" : utilisateur[7], 
                        "idagence" : utilisateur[8], "idcodefonction" : utilisateur[9], "estparti": utilisateur[10] ,"motDePasse" : utilisateur[11], "agence": utilisateur[14]}),200
    else:
        return jsonify({"error" : "Identifiants invalides"}),401