from flask import Flask, Blueprint, jsonify, request, current_app
from flask_mail import Mail, Message
from app.BDD.database import get_Database_connection
from mysql.connector import Error


modif_collab_bp = Blueprint('modif_collab', __name__)
@modif_collab_bp.route('/collaborateur/modif', methods=['POST', 'OPTIONS'])
def ajout_collaborateur():
    try:
        if request.method == 'OPTIONS':
            return '', 200  # Répondre OK à la requête preflight
    
        data = request.get_json()
        if not data:
            return jsonify({"error": "Aucune donnée JSON reçue"}), 400

        idcollaborateur_modif_recu = data.get('idcollaborateur_modif')
        nom_recu = data.get('nom')
        prenom_recu = data.get('prenom')
        telephone_recu = data.get('telephone')
        email_recu = data.get('email')
        fonction_recu = data.get('fonction')
        IDcodefonction_recu = data.get('IDcodefonction')
        niveauacces_recu = data.get('niveauacces')
        IDbureau_recu = data.get('IDbureau')
        EstParti_recu = data.get('estparti')

        if any(x is None for x in [idcollaborateur_modif_recu, nom_recu, prenom_recu, email_recu, fonction_recu, IDcodefonction_recu, niveauacces_recu, IDbureau_recu]):
            return jsonify({"error": "Tous les champs sont requis"}), 400

        #if verification_profil(data.get('email')):
            #return jsonify({"error": "Cette adresse mail est déjà utilisée pour un autre compte utilisateur"}), 400
            
        description_creee = prenom_recu + " " + nom_recu.upper()


        conn = None
        cursor = None

        try : 

            conn = get_Database_connection()
            if not conn:
                return jsonify({"error" : "Erreur de connexion à la base de données"}),500
                
            cursor = conn.cursor()
            requete =  """
                        UPDATE tcollaborateur 
                        SET description = %s, nom = %s, prenom = %s, telephone = %s, mail = %s, fonctiondescription = %s, IDAgence = %s, IDFonction = %s, niveau = %s, estparti = %s
                        WHERE ID = %s
                    """
                
            valeurs = (description_creee, nom_recu, prenom_recu, telephone_recu, email_recu, fonction_recu,  IDbureau_recu, IDcodefonction_recu, niveauacces_recu, 
                    EstParti_recu, idcollaborateur_modif_recu)

            cursor.execute(requete, valeurs)
            conn.commit()
        
        finally: 
            if cursor :
                cursor.close()
            if conn:
                conn.close()

        return jsonify({"message": "Collaborateur modifié avec succès"}), 200
        
    except Error as e:
        return jsonify({"message": "Erreur lors de l'insertion en base de la modification d'élément", "erreur": str(e)  }), 500

    except Exception as e:
        return jsonify({"message": "Erreur inattendue", "erreur": str(e)}), 500



#Vérifie si l'adresse mail renseigné sur le web n'existe pas déjà pour un autre compte
def verification_profil(email):
    
    conn = None
    cursor = None

    try : 
        conn = get_Database_connection()
        request = "SELECT * FROM `tcollaborateur` WHERE MAIL = %s"
        cursor = conn.cursor()
        cursor.execute(request, (email,))

        utilisateur = cursor.fetchone()
    
    finally: 
        if cursor :
            cursor.close()
        if conn:
            conn.close()

    if utilisateur:
        return True
    else:
        return False
    