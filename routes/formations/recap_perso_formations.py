from flask import Flask, Blueprint, jsonify, request, current_app
from app.BDD.database import get_Database_connection
from mysql.connector import Error


recap_perso_formation_bp = Blueprint('recap_perso_form', __name__)

@recap_perso_formation_bp.route('/formation/recap_perso', methods = ['POST', 'OPTIONS'])
def recap_perso():
    try:
        if request.method == 'OPTIONS':
            return '', 200 #requete preflight

        data = request.get_json()
        if data is None:
            return jsonify({"error" : "Aucun JSON reçu"}),400
        
        idcollaborateur_recu = data.get('IDCollab')

        if (idcollaborateur_recu is None):
            return jsonify({"error": "Tous les champs sont requis"}), 400

        conn = None
        cursor = None

        try : 

            conn = get_Database_connection()
            if not conn:
                return jsonify({'error':'Erreur de connexion à la base de données'}),500

            #activer le dictionnaire permet l'utilisation d'alias de la requete SQL (permet de se faire renvoyer une liste de dictionnaire et non une liste de tuples)
            cursor = conn.cursor(dictionary=True)

            #requête composée
            requete = """
                            SELECT c.ID as IDCollaborateur, c.Description as DescriptionCollaborateur, c.FonctionDescription as FonctionDescCollaborateur, a.Description as AgenceDescription, f.ID as IDFormation, f.Type as TypeFormation,
                            f.Theme as ThemeFormation, f.Duree as DureeFormation, p.ID as IDParticipationFormCollab, p.Remarque as RemarqueParticipant, p.EstInscrit as EstInscritParticipant, date_format(p.DateSignature, '%d/%m/%Y') as DateSignatureParticipant
                            FROM tcollaborateur c
                            JOIN tparticipantformation p ON c.ID = p.IDCollaborateur
                            JOIN tformation f ON f.ID = p.IDFormation
                            JOIN tagence a ON c.IDAgence = a.ID
                            WHERE c.ID = %s
                            AND YEAR(p.DateSignature) = YEAR(CURDATE())
                            AND p.EstInscrit = true
                            ORDER BY 
                                CASE f.Type
                                    WHEN 'Formation en Conformité' then 1
                                    WHEN 'Formation en Gestion' then 2
                                    WHEN 'Formation en Fiscalité' then 3
                                    WHEN 'Formation Commerciale' then 4
                                    WHEN 'Formation Data O2S' then 5
                                    WHEN 'Formation Partenaire' then 6
                                    WHEN 'Formation Immobilier' then 7
                                    WHEN 'Formation CIF' then 8
                                    WHEN 'Formation d\\'Intégration' then 9
                                    WHEN 'Formation Complémentaire' then 10
                                    else 11
                                END,
                                p.DateSignature DESC
                        """
            
            cursor.execute(requete, (idcollaborateur_recu, ))
            formations = cursor.fetchall()
        
        finally: 
            if cursor :
                cursor.close()
            if conn:
                conn.close()


        #si aucun résultat
        if not formations:
            formations_liste = []
            return formations_liste

        formations_liste = [
            {"IDCollaborateur": form["IDCollaborateur"], "DescriptionCollaborateur": form["DescriptionCollaborateur"], "FonctionDescCollaborateur": form["FonctionDescCollaborateur"], 
             "AgenceDescription": form["AgenceDescription"], "IDFormation": form["IDFormation"], "TypeFormation": form["TypeFormation"], "ThemeFormation": form["ThemeFormation"], 
             "DureeFormation": format_en_heure(form["DureeFormation"]), "DureeFormationBrute": form["DureeFormation"], "IDParticipationFormCollab": form["IDParticipationFormCollab"], "RemarqueParticipant": form["RemarqueParticipant"], 
             "EstInscritParticipant": form["EstInscritParticipant"], "DatePresenceParticipant": form["DateSignatureParticipant"]}
            for form in formations
        ]
        
        return jsonify(formations_liste), 200

    except Error as e:
        import traceback
        traceback.print_exc()
        return jsonify({"message": "Erreur lors de la récupération de données de la base", "erreur": str(e)}), 500
 
    except Exception as e:
        return jsonify({"message": "Erreur inattendue", "erreur": str(e)}), 500
    


recap_perso_formation_listeAnnee_bp = Blueprint('recap_perso_form_annee', __name__)
@recap_perso_formation_listeAnnee_bp.route('/formation/recap_perso/listeAnnee', methods = ['POST', 'OPTIONS'])
def recap_perso():
    try:
        if request.method == 'OPTIONS':
            return '', 200 #requete preflight

        data = request.get_json()
        if data is None:
            return jsonify({"error" : "Aucun JSON reçu"}),400
        
        idcollaborateur_recu = data.get('IDCollab')
        annee_recu = data.get('annee')

        if any(x is None for x in [idcollaborateur_recu, annee_recu]):
            return jsonify({"error": "Tous les champs sont requis"}), 400

        
        conn = None
        cursor = None

        try : 

            conn = get_Database_connection()
            if not conn:
                return jsonify({'error':'Erreur de connexion à la base de données'}),400
            
            #activer le dictionnaire permet l'utilisation d'alias de la requete SQL (permet de se faire renvoyer une liste de dictionnaire et non une liste de tuples)
            cursor = conn.cursor(dictionary=True)

            #requête composée
            requete = """
                            SELECT c.ID as IDCollaborateur, c.Description as DescriptionCollaborateur, c.FonctionDescription as FonctionDescCollaborateur, a.Description as AgenceDescription, f.ID as IDFormation, f.Type as TypeFormation,
                            f.Theme as ThemeFormation, f.Duree as DureeFormation, p.ID as IDParticipationFormCollab, p.Remarque as RemarqueParticipant, p.EstInscrit as EstInscritParticipant, date_format(p.DateSignature, '%d/%m/%Y') as DateSignatureParticipant
                            FROM tcollaborateur c
                            JOIN tparticipantformation p ON c.ID = p.IDCollaborateur
                            JOIN tformation f ON f.ID = p.IDFormation
                            JOIN tagence a ON c.IDAgence = a.ID
                            WHERE c.ID = %s
                            AND YEAR(p.DateSignature) = %s
                            AND p.EstInscrit = true
                            ORDER BY 
                                CASE f.Type
                                    WHEN 'Formation en Conformité' then 1
                                    WHEN 'Formation en Gestion' then 2
                                    WHEN 'Formation en Fiscalité' then 3
                                    WHEN 'Formation Commerciale' then 4
                                    WHEN 'Formation Data O2S' then 5
                                    WHEN 'Formation Partenaire' then 6
                                    WHEN 'Formation Immobilier' then 7
                                    WHEN 'Formation CIF' then 8
                                    WHEN 'Formation d\\'Intégration' then 9
                                    WHEN 'Formation Complémentaire' then 10
                                    else 11
                                END,
                                p.DateSignature DESC
                        """
            
            cursor.execute(requete, (idcollaborateur_recu, annee_recu, ))
            formations = cursor.fetchall()
        
        finally: 
            if cursor :
                cursor.close()
            if conn:
                conn.close()


        #si aucun résultat
        if not formations:
            formations_liste = []
            return formations_liste

        formations_liste = [
            {"IDCollaborateur": form["IDCollaborateur"], "DescriptionCollaborateur": form["DescriptionCollaborateur"], "FonctionDescCollaborateur": form["FonctionDescCollaborateur"], 
             "AgenceDescription": form["AgenceDescription"], "IDFormation": form["IDFormation"], "TypeFormation": form["TypeFormation"], "ThemeFormation": form["ThemeFormation"], 
             "DureeFormation": format_en_heure(form["DureeFormation"]), "DureeFormationBrute": form["DureeFormation"], "IDParticipationFormCollab": form["IDParticipationFormCollab"], 
             "RemarqueParticipant": form["RemarqueParticipant"], "EstInscritParticipant": form["EstInscritParticipant"], "DatePresenceParticipant": form["DateSignatureParticipant"]}
            for form in formations
        ]
        
        return jsonify(formations_liste), 200

    except Error as e:
        import traceback
        traceback.print_exc()
        return jsonify({"message": "Erreur lors de la récupération de données de la base", "erreur": str(e)}), 500
    
    except Exception as e:
        return jsonify({"message": "Erreur inattendue", "erreur": str(e)}), 500



def format_en_heure(duree):
    duree_float = float(duree)
    heures = int(duree_float)
    minutes = round((duree_float - heures) * 60)
    return f"{heures}h{minutes:02d}"
