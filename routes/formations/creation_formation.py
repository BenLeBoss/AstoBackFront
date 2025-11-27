import random
import string
import datetime
import urllib.parse

from flask import Flask, Blueprint, jsonify, request, current_app
from flask_mail import Message
from app.BDD.database import get_Database_connection
from mysql.connector import Error
import traceback


creationFormation_bp = Blueprint('creationFormation', __name__)
@creationFormation_bp.route('/formation/creation', methods = ['POST', 'OPTIONS'])
def reception_données():
    try:

        if request.method == 'OPTIONS':
            return '', 200  # Répondre OK à la requête preflight
    
        data = request.get_json()
        if not data:
            return jsonify({"error": "Aucune donnée JSON reçue"}), 400


        categorie_recu = data.get('categorie')
        themeDescription_recu = data.get('themeDescription')
        themeID_recu = data.get('themeID')
        jour_recu = data.get('jour')
        mois_recu = data.get('mois')
        annee_recu = data.get('annee')
        heure_recu = data.get('heure')
        minutes_recu = data.get('minutes')
        estObligatoire_recu = data.get('estObligatoire')
        duree_heure_recu = data.get('duree_heure')
        duree_minutes_recu = data.get('duree_minutes')
        formateurID_recu = data.get('formateurID')
        formateurDescription_recu = data.get('formateurDescription')
        formateurOccasionnel_recu = data.get('formateurOccasionnel')
        formateurOccasionnelListeID_recu = data.get('formateurOccasionnelID')
        formateurOccasionnelListeDescription_recu = data.get('formateurOccasionelDescription')
        enLigne_recu = data.get('enLigne')
        enPresentiel_recu = data.get('enPresentiel')
        estMixte_recu = data.get('estMixte')
        tableau_Fonction_IDs_recu = data.get('tabFonctionIDs')
        tableau_Agence_IDs_recu = data.get('tabAgenceIDs')
        tableau_Collaborateur_IDs_recu = data.get('tabCollaborateurIDs')


        if any(x is None for x in [categorie_recu, themeDescription_recu, themeID_recu, jour_recu, mois_recu, annee_recu, heure_recu, minutes_recu, estObligatoire_recu, duree_heure_recu, 
                                    duree_minutes_recu, formateurDescription_recu, formateurID_recu, formateurOccasionnel_recu, enLigne_recu, enPresentiel_recu, 
                                    estMixte_recu, tableau_Fonction_IDs_recu, tableau_Agence_IDs_recu, tableau_Collaborateur_IDs_recu]):
            return jsonify({"error": "Tous les champs sont requis"}), 400


        #préparation des variables
        categorie = format_categorie(categorie_recu)
        code_acces = creer_code_acces(6)
        date_formation = str(annee_recu) + '-' + str(mois_recu + 1) + '-' + str(jour_recu)
        mois = mois_recu + 1
        jour = jour_recu
        mois_mail = str(mois).zfill(2)
        jour_mail = str(jour).zfill(2)
        date_mail = jour_mail + '-' + mois_mail + '-' + str(annee_recu)
        heure_recu = str(heure_recu)
        minutes_recu = str(minutes_recu)
        if len(heure_recu) == 1:
            heure_formation = '0' + heure_recu + 'h' + minutes_recu
        else:
            heure_formation = heure_recu + 'h' + minutes_recu
        duree = format_en_float(duree_heure_recu, duree_minutes_recu)
        duree_mail = str(duree_heure_recu) + 'h' + str(duree_minutes_recu)
        if estMixte_recu:
            enLigne_recu = True
            enPresentiel_recu = True
        if estMixte_recu:
            lieu = 'En ligne / En présentiel'
        elif enLigne_recu:
            lieu = 'En ligne'
        elif enPresentiel_recu:
            lieu = 'En présentiel'
        dateCreation = datetime.datetime.now()
        if estObligatoire_recu:
            estObligatoire = 'OUI'
        else:
            estObligatoire = 'NON'

            
        with get_Database_connection() as conn:
                try : 
                    
                    if not conn:
                        return jsonify({"error" : "Erreur de connexion à la base de données"}),500

                    # Bonus . Ajouter un formateur occasionnel si nécessaire
                    if formateurID_recu != "":
                        FormateurID = formateurID_recu
                        FormateurDescription = formateurDescription_recu
                    elif formateurOccasionnelListeID_recu != "":
                        FormateurID = formateurOccasionnelListeID_recu
                        FormateurDescription = formateurOccasionnelListeDescription_recu
                    else:
                        FormateurID = ajouter_formateur_occasionnel(conn, formateurID_recu, formateurDescription_recu, formateurOccasionnel_recu)
                        FormateurDescription = formateurOccasionnel_recu


                    # 1 . Création de la formation
                    id_derniere_formation_inserée = creation_formation(conn, categorie, themeID_recu, FormateurID, code_acces, enPresentiel_recu, enLigne_recu, date_formation, heure_formation, duree, 
                                                        estObligatoire_recu, dateCreation)

                    # 2 . Ajout des participants à la formation
                    ajout_participants_formation(conn, id_derniere_formation_inserée, tableau_Collaborateur_IDs_recu)

                    # 3 . Récupération des adresses mail
                    
                    tab_mails_collaborateurs = recuperation_adresse_mail(conn, tableau_Collaborateur_IDs_recu)
                    
                    # 4 . Envoi des mails aux participants
                    try :
                        envoi_mail_participants(conn, id_derniere_formation_inserée, tab_mails_collaborateurs, categorie, date_mail, heure_formation, duree_mail, themeDescription_recu, 
                                            FormateurDescription, lieu, estObligatoire)
                    
                    except Exception as mail_error:
                        print(f"Échec de l'envoi du mail : {mail_error}")
                    
                    


                    # 6 . Commit général
                    conn.commit()


                except Exception as db_error:
                    conn.rollback()
                    raise db_error

        return jsonify({"message": "Formation créée et collaborateur(s) ajouté(s) avec succès"}), 201 
    
    except Error as e:
        traceback.print_exc()
        return jsonify({"message": "Erreur lors de la récupération de données de la base", "erreur": str(e)}), 500

    except Exception as e:
        traceback.print_exc()
        return jsonify({"message": "Erreur inattendue", "erreur": str(e)}), 500



def ajouter_formateur_occasionnel(conn, formateurID_recu, formateurDescription_recu, formateurOccasionnel_recu):
    if formateurID_recu == "" and formateurDescription_recu == 'null' and formateurOccasionnel_recu:
        cursor = conn.cursor()

        requete =  """
                    INSERT INTO tformateur (IDCollaborateur, Description, EstExterne) 
                    VALUES (0, %s, True)
                    """               

        cursor.execute(requete, (formateurOccasionnel_recu, ))

        id_derniere_formation_inserée = cursor.lastrowid

        return id_derniere_formation_inserée
    


def creation_formation(conn, categorie, themeID_recu, formateurID_recu, code_acces, enPresentiel_recu, enLigne_recu, date_formation, heure_formation, duree, 
                        estObligatoire_recu, dateCreation): 

    try:
        cursor = conn.cursor()

        requete =  """
                    INSERT INTO tformation (Type, IDtheme, IDFormateur, CodeAccesFormation, EnPresentiel, Enligne, DateFormation, Heure, Duree, EstObligatoire, DateCreation) 
                    VALUES (%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s)
                    """               
        valeurs = (categorie, themeID_recu, formateurID_recu, code_acces, enPresentiel_recu, enLigne_recu, date_formation, heure_formation, duree, estObligatoire_recu, dateCreation)

        cursor.execute(requete, valeurs)

        id_derniere_formation_inserée = cursor.lastrowid

        return id_derniere_formation_inserée

    except Exception as e:
        print("Erreur lors de la création de la formation :", e)
        raise

    finally:
        cursor.close()
  


#ajoute les participants dans la table de liaison tparticipantformation
def ajout_participants_formation(conn, id_derniere_formation_inserée, tableau_Collaborateur_IDs_recu):
    
    try:
        cursor = conn.cursor()

        for collaborateur in tableau_Collaborateur_IDs_recu:
            requete =  """
                    INSERT INTO tparticipantformation (IDFormation, IDCollaborateur, EstInscrit) 
                    VALUES (%s,%s,%s)
                    """ 
            valeurs = (id_derniere_formation_inserée, collaborateur, False)

            cursor.execute(requete, valeurs)

    except Exception as e:
        print("Erreur lors de la création des participants :", e)
        raise

    finally:
        cursor.close()


#va chercher les adresses mail à l'aide du tableau d'IDs des collaborateurs fournis
def recuperation_adresse_mail(conn, tableau_Collaborateur_IDs_recu):

    try:
        cursor = conn.cursor()

        if (tableau_Collaborateur_IDs_recu):
            requete =  """
                            SELECT mail FROM tcollaborateur WHERE id IN (
                        """ 
            
            # en fonction du nombre d'éléments présents dans le tableau d'IDs reçus
            # on construit la requête en fonction des marqueurs de substitution/placeholder (%s)
            for index, elt in enumerate(tableau_Collaborateur_IDs_recu):
                if (index != len(tableau_Collaborateur_IDs_recu)-1):
                    requete += "%s, "
                else :
                    requete += "%s)"

            cursor.execute(requete, tuple(tableau_Collaborateur_IDs_recu))
            tab_mails_collaborateurs = [elt[0] for elt in cursor.fetchall()]

            return tab_mails_collaborateurs
        
    except Exception as e:
        print("Erreur lors de la création de la formation :", e)
        raise

    finally:
        cursor.close()

        



#envoi des invitations à la formation par mail à l'aide du tableau contenant les mails des collaborateurs concernés
def envoi_mail_participants(conn, id_derniere_formation_inserée, tab_mails_collaborateurs, categorie, date_formation, heure_formation, duree_mail, themeDescription_recu, 
                            formateurDescription_recu, lieu, estObligatoire):
    try:
        if tab_mails_collaborateurs:
            cursor = conn.cursor()
            try:
                # Construire une requête pour récupérer tous les noms d'un coup en fonction de la taille du tableau tab_mails_collaborateurs
                format_strings = ",".join(["%s"] * len(tab_mails_collaborateurs))
                requete = f"SELECT id, mail, Description FROM tcollaborateur WHERE mail IN ({format_strings})"
                cursor.execute(requete, tuple(tab_mails_collaborateurs))
                resultats = cursor.fetchall() 
                
                collab_info_dict = {mail: (id_collab, desc) for id_collab, mail, desc in resultats}

                # Envoyer les mails
                mail = current_app.extensions['mail']
                for collab_mail in tab_mails_collaborateurs:
                    collab_info  = collab_info_dict.get(collab_mail, (None, "Inconnu"))
                    collab_id, nom = collab_info
                    msg = Message(
                        subject='Nouvelle Formation',
                        recipients=[collab_mail]
                    )
                    msg.html = corps_mail(collab_id, id_derniere_formation_inserée, nom, categorie, date_formation, heure_formation, duree_mail, themeDescription_recu, formateurDescription_recu, lieu, estObligatoire)
                    mail.send(msg)
            finally:
                cursor.close()
    except Exception as e:
        print("Erreur lors de l'envoi de mail :", e)
        raise



#formate les catégories de formations
def format_categorie(categorie_recu):
    match(categorie_recu):
        case 'Integration':
            return "Formation d'Intégration"
        case 'Conformite':
            return "Formation en Conformité"
        case 'Gestion':
            return "Formation en Gestion"
        case 'Fiscalite':
            return "Formation en Fiscalité"
        case 'Commerciale':
            return "Formation Commerciale"
        case 'Data_o2s':
            return "Formation Data O2S"
        case 'Partenaire':
            return "Formation Partenaire"
        case 'Cif':
            return "Formation CIF"
        case 'Immobilier':
            return "Formation Immobilier"
        case _:
            return "Formation Complémentaire"
    

#crée uncode d'accès aléatoire
def creer_code_acces(taille_totale):

    #autorise les minuscules/majuscules + chiffres
    caracteres_possibles = string.ascii_letters + string.digits

    code = ''.join(random.choices(caracteres_possibles, k=taille_totale))

    return code

#transforme une durée en heure/minutes en float
def format_en_float(heures_recu, minutes_recu):
    
    heures = int(heures_recu)
    minutes = int(minutes_recu)

    return round(heures + (minutes / 60), 2)


def corps_mail(idCollaborateur, idFormation, nom, categorie, date, heure, duree, theme, formateur, lieu, estObligatoire):

    url_deBase = "http://localhost:5173/formation/inscription"
    params = {
        "idCollaborateur": idCollaborateur,
        "idFormation": idFormation
    }
    paramsEncodes = urllib.parse.urlencode(params)
    url_entier = f"{url_deBase}?{paramsEncodes}"


    corps = """
                <h1> CECI EST UN TEST DE DEVELOPPEMENT </h1>
                <h2> Invitation à une formation </h2>
                <p> Veuillez ne pas répondre à ce mail </p>
                <p> Destinataire : <b>{nom}</b></p><br/>
                <p> Bonjour, </p>
                <p> Une nouvelle <b>{categorie}</b> aura lieu le <b>{date}</b> à <b>{heure}</b> </p>
                <p> Sa durée sera de <b>{duree}</b> </p>
                <p> Thème de la formation : <b>{theme}</b> </p>
                <p> Formateur(s) : <b>{formateur}</b> </p>
                <p> Lieu de formation : <b>{lieu}</b> </p>
                <p> Formation obligatoire : <b>{estObligatoire}</b> </p>
                <p> <b>Merci de confirmer ta présence ou non en cliquant sur le lien ci-dessous :</b> </p>
                <p> <a href={url_entier}>LIEN D'INSCRIPTION À LA FORMATION</a> </p>
                <p>
                    <b>ATTENTION : RÉPONSE OBLIGATOIRE AVANT LE JOUR DE LA FORMATION.</b><br/>
                    <label>L'absence de réponse empêche une comptabilisation correcte de vos formations.</label>
                </p>    
        """.format(
            nom=nom, categorie=categorie, date=date, heure=heure, duree=duree, theme=theme, formateur=formateur, lieu=lieu, estObligatoire=estObligatoire, 
            url_entier=url_entier
        )
    
    return corps