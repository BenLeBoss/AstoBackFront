
from flask import Flask, Blueprint, jsonify, request, current_app
from app.BDD.database import get_Database_connection
from mysql.connector import Error
import traceback

liste_recherchecollaborateurs_bp = Blueprint('liste_recherchecollabs', __name__)

@liste_recherchecollaborateurs_bp.route('/collaborateur/liste/recherche', methods = ['POST', 'OPTIONS'])
def liste_recherchecollaborateurs():
    try:
        if request.method == 'OPTIONS':
            return '', 200 #requete preflight

        data = request.get_json()
        if data is None:
            return jsonify({"error" : "Aucun JSON reçu"}),400

        texte_recherche_recu = data.get('recherche')
        idagence_recu = data.get('idagence')
        idcodefonction_recu = data.get('idcodefonction')


        conn = None
        cursor = None

        try : 

            conn = get_Database_connection()
            if not conn:
                return jsonify({'error':'Erreur de connexion à la base de données'}),500

            cursor = conn.cursor()
            #requête composée
            requete = """
                        select c.ID, c.description, c.nom, c.prenom, c.fonctiondescription, c.niveau, c.mail, c.estparti, c.idagence, a.description 
                        from tcollaborateur c, tagence a 
                        where c.EstParti = false
                        AND c.IDAgence = a.ID
                        AND lower(replace(c.description, '  ', ' ')) like %s
                        """
            
            #si l'utilisateur a sélectionné un élément dans la liste des bureaux
            if idagence_recu:
                requete = requete + "AND c.idagence = %s"

            #si l'utilisateur a sélectionné un élément dans la liste des code fonctions
            if idcodefonction_recu:
                requete = requete + "AND c.idfonction = %s"

            if idagence_recu and idcodefonction_recu:
                cursor.execute(requete, (f'%{texte_recherche_recu}%', idagence_recu, idcodefonction_recu, ))
            elif idagence_recu:
                cursor.execute(requete, (f'%{texte_recherche_recu}%', idagence_recu, ))
            elif idcodefonction_recu:
                cursor.execute(requete, (f'%{texte_recherche_recu}%', idcodefonction_recu, ))
            else:
                cursor.execute(requete, (f'%{texte_recherche_recu}%', ))
            
            
            collaborateurs = cursor.fetchall()
        
        finally: 
            if cursor :
                cursor.close()
            if conn:
                conn.close()
       
       #si aucun résultat
        if not collaborateurs:
            collaborateurs_liste = []
            return collaborateurs_liste
            
        collaborateurs_liste = [
            {"ID": collab[0], "Description": collab[1], "Nom": collab[2], "Prenom": collab[3], "FonctionDescription": collab[4], "Niveau": collab[5], "Mail": collab[6], "EstParti": collab[7], "IDAgence": collab[8], "DescriptionAgence": collab[9]}
            for collab in collaborateurs
        ]

        return jsonify(collaborateurs_liste), 200

    except Error as e:
        return jsonify({"message": "Erreur lors de la récupération de données de la base", "erreur": str(e)}), 500
    
    except Exception as e:
        return jsonify({"message": "Erreur inattendue", "erreur": str(e)}), 500





liste_recherche_elementliste_collaborateurs_bp = Blueprint('liste_recherche_eltliste_collabs', __name__)
@liste_recherche_elementliste_collaborateurs_bp.route('/collaborateur/liste/recherche_elementliste', methods = ['POST', 'OPTIONS'])
def liste_recherche_elementliste_collaborateurs():
    try:
        if request.method == 'OPTIONS':
            return '', 200 #requete preflight

        data = request.get_json()
        if data is None:
            return jsonify({"error" : "Aucun JSON reçu"}),400

        idagence_recu = data.get('idagence')
        idcodefonction_recu = data.get('idcodefonction')


        conn = None
        cursor = None

        try : 

            conn = get_Database_connection()
            if not conn:
                return jsonify({'error':'Erreur de connexion à la base de données'}),500

            cursor = conn.cursor()
            #requête composée
            requete = """
                        select c.ID, c.description, c.nom, c.prenom, c.fonctiondescription, c.niveau, c.mail, c.estparti, c.idagence, a.description 
                        from tcollaborateur c, tagence a 
                        where c.EstParti = false
                        AND c.IDAgence = a.ID
                        """
            
            #si l'utilisateur a sélectionné un élément dans la liste des bureaux
            if idagence_recu:
                requete = requete + "AND c.idagence = %s"

            #si l'utilisateur a sélectionné un élément dans la liste des code fonctions
            if idcodefonction_recu:
                requete = requete + "AND c.idfonction = %s"

            if idagence_recu and idcodefonction_recu:
                cursor.execute(requete, ( idagence_recu, idcodefonction_recu, ))
            elif idagence_recu:
                cursor.execute(requete, ( idagence_recu, ))
            elif idcodefonction_recu:
                cursor.execute(requete, ( idcodefonction_recu, ))
            
            
            collaborateurs = cursor.fetchall()
        
        finally: 
            if cursor :
                cursor.close()
            if conn:
                conn.close()
       
       #si aucun résultat
        if not collaborateurs:
            collaborateurs_liste = []
            return collaborateurs_liste
            
        collaborateurs_liste = [
            {"ID": collab[0], "Description": collab[1], "Nom": collab[2], "Prenom": collab[3], "FonctionDescription": collab[4], "Niveau": collab[5], "Mail": collab[6], "EstParti": collab[7], "IDAgence": collab[8], "DescriptionAgence": collab[9]}
            for collab in collaborateurs
        ]

        return jsonify(collaborateurs_liste), 200

    except Error as e:
        return jsonify({"message": "Erreur lors de la récupération de données de la base", "erreur": str(e)}), 500
    
    except Exception as e:
        return jsonify({"message": "Erreur inattendue", "erreur": str(e)}), 500



liste_suppression_collab_bp = Blueprint('supprimer_collab', __name__)
@liste_suppression_collab_bp.route('/collaborateur/liste/suppression', methods=['POST', 'OPTIONS'])
def suppression_collaborateur():
    try:
        if request.method == 'OPTIONS':
            return '', 200  # Répondre OK à la requête preflight
    
        data = request.get_json()
        if not data:
            return jsonify({"error": "Aucune donnée JSON reçue"}), 400

        IDCollaborateur_recu = data.get('IDCollaborateurSuppression')

        if (IDCollaborateur_recu is None):
            return jsonify({"error": "Tous les champs sont requis"}), 400


        conn = None
        cursor = None

        try : 

            conn = get_Database_connection()
            if not conn:
                return jsonify({"error" : "Erreur de connexion à la base de données"}),500
            
            cursor = conn.cursor()
            requete = "Delete from tcollaborateur where id = %s"

            cursor.execute(requete, (IDCollaborateur_recu, ))
            conn.commit()
            
        
        finally: 
            if cursor :
                cursor.close()
            if conn:
                conn.close()


        return jsonify({"message": "Collaborateur supprimé avec succès"}), 200 
    
    except Error as e:
        traceback.print_exc()
        return jsonify({"message": "Erreur lors de l'insertion en base de la suppression d'élément", "erreur": str(e)  }), 500
    
    except Exception as e:
        return jsonify({"message": "Erreur inattendue", "erreur": str(e)}), 500