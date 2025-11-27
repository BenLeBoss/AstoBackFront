from flask import Flask, Blueprint, jsonify, request, current_app
from app.BDD.database import get_Database_connection
from mysql.connector import Error


getListeFormations_bp = Blueprint('getlisteformations', __name__)
@getListeFormations_bp.route('/formation/liste', methods = ['GET', 'OPTIONS'])
def liste_formations():
        
    try:

        if request.method == 'OPTIONS':
            return '', 200 #requete preflight
        

        conn = None
        cursor = None

        try : 

            conn = get_Database_connection()
            if not conn:
                return jsonify({'error':'Erreur de connexion à la base de données'}),500

            cursor = conn.cursor(dictionary=True)

            requeteFormationFutures = """
                                        SELECT 
                                            f.ID AS IDFormation,
                                            f.Type AS TypeFormation,
                                            f.IDTheme as IDTheme,
                                            f.Theme AS ThemeFormation,
                                            t.Theme AS ThemeFormation_ListeDeroulante,
                                            DATE_FORMAT(f.DateFormation, "%d/%m/%Y") AS DateFormation,
                                            f.Duree AS DureeFormation, 
                                            f.EnPresentiel AS EnPresentielFournisseur, 
                                            f.EnLigne AS EnLigneFournisseur, 
                                            f.EstObligatoire AS EstObligatoireFournisseur
                                        FROM sys.tformation f
                                        LEFT JOIN sys.tformation_listesderoulantes t ON f.IDTheme = t.ID
                                        WHERE f.DateFormation >= now()
                                        ORDER BY f.DateFormation DESC;
                                    """

            requeteFormationPassees = """
                                        SELECT 
                                            f.ID AS IDFormation,
                                            f.Type AS TypeFormation,
                                            f.IDTheme as IDTheme,
                                            f.Theme AS ThemeFormation,
                                            t.Theme AS ThemeFormation_ListeDeroulante,
                                            DATE_FORMAT(f.DateFormation, "%d/%m/%Y") AS DateFormation,
                                            f.Duree AS DureeFormation, 
                                            f.EnPresentiel AS EnPresentielFournisseur, 
                                            f.EnLigne AS EnLigneFournisseur, 
                                            f.EstObligatoire AS EstObligatoireFournisseur
                                        FROM sys.tformation f
                                        LEFT JOIN sys.tformation_listesderoulantes t ON f.IDTheme = t.ID
                                        WHERE f.DateFormation < now()
                                        ORDER BY f.DateFormation DESC;
                                    """



            cursor.execute(requeteFormationFutures)
            formationsFutures = cursor.fetchall()

            cursor.execute(requeteFormationPassees)
            formationsPassees = cursor.fetchall()
        
        finally: 
            if cursor :
                cursor.close()
            if conn:
                conn.close()
            
       #si aucun résultat
        if not formationsFutures and not formationsPassees:
            return jsonify({"message": "Aucune formation à afficher"}), 400
           

        formationsFutures_liste = []

        for form in formationsFutures :
            Lieu = ''
            if form["EnPresentielFournisseur"] and form["EnLigneFournisseur"] :
                Lieu = 'En présentiel/En ligne'
            else :
                if form["EnPresentielFournisseur"]:
                    Lieu = 'En présentiel'
                if form["EnLigneFournisseur"]:
                    Lieu = 'En ligne'

            formationsFutures_liste.append({"ID": form["IDFormation"], "TypeFormation": form["TypeFormation"], 
                    "ThemeFormation": form["ThemeFormation_ListeDeroulante"] if form["ThemeFormation_ListeDeroulante"] is not None else form["ThemeFormation"], 
                    "DateFormation": form["DateFormation"], "DureeFormation": format_en_heure(form["DureeFormation"]), 
                    "EnLignePresentielFournisseur": Lieu, 
                    "EstObligatoireFournisseur": "OUI" if form["EstObligatoireFournisseur"] else "NON"})


        formationsPassees_liste = []

        for form in formationsPassees :
            Lieu = ''
            if form["EnPresentielFournisseur"] and form["EnLigneFournisseur"] :
                Lieu = 'En présentiel/En ligne'
            else :
                if form["EnPresentielFournisseur"]:
                    Lieu = 'En présentiel'
                if form["EnLigneFournisseur"]:
                    Lieu = 'En ligne'

            formationsPassees_liste.append({"ID": form["IDFormation"], "TypeFormation": form["TypeFormation"], 
                    "ThemeFormation": form["ThemeFormation_ListeDeroulante"] if form["ThemeFormation_ListeDeroulante"] is not None else form["ThemeFormation"], 
                    "DateFormation": form["DateFormation"], "DureeFormation": format_en_heure(form["DureeFormation"]), 
                    "EnLignePresentielFournisseur": Lieu, 
                    "EstObligatoireFournisseur": "OUI" if form["EstObligatoireFournisseur"] else "NON"})
                
            

        return jsonify({"FormationsFuturesListe" : formationsFutures_liste, "FormationsPasseesListe" : formationsPassees_liste}), 200

    except Error as e:
        return jsonify({"message": "Erreur lors de la récupération de données de la base", "erreur": str(e)}), 500
    
    except Exception as e:
        return jsonify({"message": "Erreur inattendue", "erreur": str(e)}), 500
    



def format_en_heure(duree):
    duree_float = float(duree)
    heures = int(duree_float)
    minutes = round((duree_float - heures) * 60)
    return f"{heures}h{minutes:02d}"