from flask import Flask, Blueprint, jsonify, request, current_app
from app.BDD.database import get_Database_connection
#from ...BDD.database import get_Database_connection
from mysql.connector import Error


getCollaborateurFromFonctionAgence_bp = Blueprint('getcollabsfromfonctionagence', __name__)
@getCollaborateurFromFonctionAgence_bp.route('/formation/recupCollabs', methods = ['POST', 'OPTIONS'])
def liste_collaborateurFromFonctionAgence():
        
    try:

        if request.method == 'OPTIONS':
            return '', 200 #requete preflight

        data = request.get_json()
        if data is None:
            return jsonify({"error" : "Aucun JSON reçu"}),400
        

        tableau_Agence_IDs_recu = data.get('tabAgenceIDs')
        tableau_Fonction_IDs_recu = data.get('tabFonctionIDs')
        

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
                        from tcollaborateur c 
                        join tagence a on c.IDAgence = a.ID  
                        join tfonctioncollaborateur f on c.IDFonction = f.ID
                        where c.EstParti = false 
                        AND c.idagence in (
                    """
            
            # en fonction du nombre d'éléments présents dans le tableau d'IDs reçus
            # on construit la requête en fonction des marqueurs de substitution/placeholder (%s)
            for index, elt in enumerate(tableau_Agence_IDs_recu):
                if (index != len(tableau_Agence_IDs_recu)-1):
                    requete += "%s, "
                else :
                    requete += "%s)"

            if (tableau_Fonction_IDs_recu):
                requete += "AND c.IDFonction in ("

                for index, elt in enumerate(tableau_Fonction_IDs_recu):
                    if (index != len(tableau_Fonction_IDs_recu)-1):
                        requete += "%s, "
                    else :
                        requete += "%s)" 



            requete += " order by c.nom;"
                
            temp_tabs = tuple(tableau_Agence_IDs_recu) + tuple(tableau_Fonction_IDs_recu)

            cursor.execute(requete, temp_tabs)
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
            {"ID": collab[0], "Description": collab[1], "Nom": collab[2], "Prenom": collab[3], "FonctionDescription": collab[4], "Niveau": collab[5], "Mail": collab[6], 
             "EstParti": collab[7], "IDAgence": collab[8], "DescriptionAgence": collab[9]}
            for collab in collaborateurs
        ]

        return jsonify(collaborateurs_liste), 200

    except Error as e:
        return jsonify({"message": "Erreur lors de la récupération de données de la base", "erreur": str(e)}), 500
    
    except Exception as e:
        return jsonify({"message": "Erreur inattendue", "erreur": str(e)}), 500
    