from flask import Flask, Blueprint, jsonify, request, current_app
from app.BDD.database import get_Database_connection
from mysql.connector import Error


listes_deroulantes_bp = Blueprint('listes_deroulantes', __name__)
@listes_deroulantes_bp.route('/formation/listes_deroulantes', methods = ['POST', 'OPTIONS'])
def listes_deroulantes():
    try:
        if request.method == 'OPTIONS':
            return '', 200 #requete preflight

        data = request.get_json()
        if data is None:
            return jsonify({"error" : "Aucun JSON reçu"}),400

        categorie_recu = data.get('categorie_recu')

        if (categorie_recu is None):
            return jsonify({"error": "Tous les champs sont requis"}), 400


        conn = None
        cursor = None

        try : 

            conn = get_Database_connection()
            if not conn:
                return jsonify({'error':'Erreur de connexion à la base de données'}),500

            cursor = conn.cursor()
            #requête composée
            requete = """
                        select * from tformation_listesderoulantes where categorie = %s
                    """

            cursor.execute(requete, (categorie_recu, ))
            
            elements = cursor.fetchall()

        finally: 
            if cursor :
                cursor.close()
            if conn:
                conn.close()
       
        #si aucun résultat
        if not elements:
            elements_liste = []
            return elements_liste
            
        elements_liste = [
            {"ID": elt[0], "Categorie": elt[1], "Theme": elt[2], "SousTheme1": elt[3], "SousTheme2": elt[4]}
            for elt in elements
        ]

        return jsonify(elements_liste), 200

    except Error as e:
        return jsonify({"message": "Erreur lors de la récupération de données de la base", "erreur": str(e)}), 500
    
    except Exception as e:
        return jsonify({"message": "Erreur inattendue", "erreur": str(e)}), 500


listes_deroulantes_ajout_elt_bp = Blueprint('listes_deroulantes_ajout', __name__)
@listes_deroulantes_ajout_elt_bp.route('/formation/listes_deroulantes/ajout', methods = ['POST', 'OPTIONS'])
def listes_deroulantes_ajouter_elt():
    try:
        if request.method == 'OPTIONS':
            return '', 200 #requete preflight

        data = request.get_json()
        if data is None:
            return jsonify({"error" : "Aucun JSON reçu"}),400

        categorie_recu = data.get('categorie')
        theme_recu = data.get('theme')
        soustheme1_recu = data.get('soustheme1')
        soustheme2_recu = data.get('soustheme2')

        if any(x is None for x in [categorie_recu, theme_recu, soustheme1_recu, soustheme2_recu]):
            return jsonify({"error": "Tous les champs sont requis"}), 400


        conn = None
        cursor = None

        try : 

            conn = get_Database_connection()
            if not conn:
                return jsonify({'error':'Erreur de connexion à la base de données'}),500

            cursor = conn.cursor()
            #requête composée
            requete = """
                        INSERT INTO tformation_listesderoulantes (Categorie, Theme, SousTheme1, SousTheme2) VALUES
                        (%s, %s, %s, %s)
                    """
            
            values = (categorie_recu, theme_recu, soustheme1_recu, soustheme2_recu)
            cursor.execute(requete, values)
            
            conn.commit()

        finally: 
            if cursor :
                cursor.close()
            if conn:
                conn.close()

        return jsonify({"message": "Éléments de liste déroulante ajouté"}), 201 


    except Error as e:
        return jsonify({"message": "Erreur lors de l'insertion en base de l'ajout d'élément", "erreur": str(e)}), 500
    
    except Exception as e:
        return jsonify({"message": "Erreur inattendue", "erreur": str(e)}), 500




listes_deroulantes_suppression_elt_bp = Blueprint('listes_deroulantes_suppression', __name__)
@listes_deroulantes_suppression_elt_bp.route('/formation/listes_deroulantes/suppression', methods = ['POST', 'OPTIONS'])
def listes_deroulantes_supprimer_elt():
    try:
        if request.method == 'OPTIONS':
            return '', 200 #requete preflight

        data = request.get_json()
        if data is None:
            return jsonify({"error" : "Aucun JSON reçu"}),400

        IDTheme_recu = data.get('IDTheme')

        if IDTheme_recu is None:
            return jsonify({"error": "Tous les champs sont requis"}),400


        conn = None
        cursor = None

        try : 

            conn = get_Database_connection()
            if not conn:
                return jsonify({'error':'Erreur de connexion à la base de données'}),500

            cursor = conn.cursor()
            requete = "Delete from tformation_listesderoulantes where id = %s"

            cursor.execute(requete, (IDTheme_recu, ))
            conn.commit()
        
        finally: 
            if cursor :
                cursor.close()
            if conn:
                conn.close()

        return jsonify({"message": "Éléments de liste déroulante supprimé"}), 200


    except Error as e:
        return jsonify({"message": "Erreur lors de l'insertion en base de la suppression d'élément", "erreur": str(e)}), 500
    
    except Exception as e:
        return jsonify({"message": "Erreur inattendue", "erreur": str(e)}), 500



listes_deroulantes_modification_elt_bp = Blueprint('listes_deroulantes_modification', __name__)
@listes_deroulantes_modification_elt_bp.route('/formation/listes_deroulantes/modification', methods = ['POST', 'OPTIONS'])
def modification_collaborateur():
    try:
        if request.method == 'OPTIONS':
            return '', 200  # Répondre OK à la requête preflight
    
        data = request.get_json()
        if not data:
            return jsonify({"error": "Aucune donnée JSON reçue"}), 400

        idtheme_recu = data.get('idtheme')
        theme_recu = data.get('theme')
        soustheme1_recu = data.get('soustheme1')
        soustheme2_recu = data.get('soustheme2')

        if any(x is None for x in [idtheme_recu, theme_recu, soustheme1_recu, soustheme2_recu]):
            return jsonify({"error": "Tous les champs sont requis"}), 400

        conn = None
        cursor = None

        try : 
            conn = get_Database_connection()
            if not conn:
                return jsonify({"error" : "Erreur de connexion à la base de données"}),500
                

            cursor = conn.cursor()
            requete =  """
                        UPDATE tformation_listesderoulantes 
                        SET Theme = %s, SousTheme1 = %s, SousTheme2 = %s 
                        WHERE id = %s;
                    """
                
            valeurs = (theme_recu, soustheme1_recu, soustheme2_recu, idtheme_recu)
            cursor.execute(requete, valeurs)

            conn.commit()
        
        finally: 
            if cursor :
                cursor.close()
            if conn:
                conn.close()

        return jsonify({"message": "Theme modifié avec succès"}), 200 
        
    except Error as e:
        return jsonify({"message": "Erreur lors de l'insertion en base de la modification d'élément", "erreur": str(e)  }), 500

    except Exception as e:
        return jsonify({"message": "Erreur inattendue", "erreur": str(e)}), 500