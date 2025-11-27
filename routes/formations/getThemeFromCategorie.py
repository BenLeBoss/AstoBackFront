from flask import Flask, Blueprint, jsonify, request, current_app
from app.BDD.database import get_Database_connection
from mysql.connector import Error


getThemeFromCategorie_bp = Blueprint('getThemeFromCategorie', __name__)
@getThemeFromCategorie_bp.route('/formation/themes', methods = ['POST', 'OPTIONS'])
def liste_themeFromCategorie():
        
    try:
        
        if request.method == 'OPTIONS':
            return '', 200 #requete preflight

        
        data = request.get_json()
        if data is None:
            return jsonify({"error" : "Aucun JSON reçu"}),400
        

        categorie_recu = data.get('categorie')

        conn = None
        cursor = None

        try : 

            conn = get_Database_connection()
            if not conn:
                return jsonify({'error':'Erreur de connexion à la base de données'}),500

            cursor = conn.cursor()
            #requête composée
            requete = """
                        select * from tformation_listesderoulantes where categorie = %s order by Theme asc;
                    """
                
            cursor.execute(requete, (categorie_recu, ))
            theme = cursor.fetchall()
        
        finally: 
            if cursor :
                cursor.close()
            if conn:
                conn.close()
            
       #si aucun résultat
        if not theme:
            return jsonify({"message": "Mauvais champs reçu ou requête invalide"}), 400
           
        collaborateurs_liste = [
            {"ID": t[0], "Categorie": t[1], "Description": t[2], "SousTheme1": t[3], "SousTheme2": t[4]}
            for t in theme
        ]

        return jsonify(collaborateurs_liste), 200

    except Error as e:
        return jsonify({"message": "Erreur lors de la récupération de données de la base", "erreur": str(e)}), 500
    
    except Exception as e:
        return jsonify({"message": "Erreur inattendue", "erreur": str(e)}), 500
    