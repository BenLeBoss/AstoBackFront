import random
import string
import hashlib

from flask import Flask, Blueprint, jsonify, request, current_app
from flask_mail import Mail, Message
from app.BDD.database import get_Database_connection
from mysql.connector import Error


ajout_collab_bp = Blueprint('ajout_collab', __name__)
@ajout_collab_bp.route('/collaborateur/ajout', methods=['POST', 'OPTIONS'])
def ajout_collaborateur():
    try:
        if request.method == 'OPTIONS':
            return '', 200  # Répondre OK à la requête preflight
    
        data = request.get_json()
        if not data:
            return jsonify({"error": "Aucune donnée JSON reçue"}), 400

        nom_recu = data.get('nom')
        prenom_recu = data.get('prenom')
        telephone_recu = data.get('telephone')
        email_recu = data.get('email')
        fonction_recu = data.get('fonction')
        IDcodefonction_recu = data.get('IDcodefonction')
        niveauacces_recu = data.get('niveauacces')
        IDbureau_recu = data.get('IDbureau')

        if any(x is None for x in [nom_recu, prenom_recu, email_recu, fonction_recu, IDcodefonction_recu, niveauacces_recu, IDbureau_recu]):
            return jsonify({"error": "Tous les champs sont requis"}), 400

        #if verification_profil(data.get('email')):
            #return jsonify({"error": "Cette adresse mail est déjà utilisée pour un autre compte utilisateur"}), 400
        
        description_creee = prenom_recu + " " + nom_recu.upper()
        mdp_outils_cree = creer_mdp_outil('@n0uV_m01-2-94SS3--', 35)  #@nouv_mot-de-passe
        code_hache = hashlib.sha256(mdp_outils_cree.encode()).hexdigest()


        conn = None
        cursor = None

        try : 

            conn = get_Database_connection()
            if not conn:
                return jsonify({"error" : "Erreur de connexion à la base de données"}),500
            
            cursor = conn.cursor()
            requete =  "INSERT INTO TCollaborateur (Description, Nom, Prenom, FonctionDescription, Niveau, Telephone, Mail, IDAgence, IDFonction, EstParti, MDP_Outils, Code_Hache ) VALUES (%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s)"               
            valeurs = (description_creee, nom_recu, prenom_recu, fonction_recu, niveauacces_recu, telephone_recu, email_recu, IDbureau_recu, IDcodefonction_recu, False, mdp_outils_cree, code_hache)

            cursor.execute(requete, valeurs)
            conn.commit()

            id_inseré = cursor.lastrowid
  
        finally: 
            if cursor :
                cursor.close()
            if conn:
                conn.close()


        res_mail = envoi_mail_nouveau_collaborateur(email_recu, mdp_outils_cree)

        return jsonify({"message": "Collaborateur ajouté avec succès, " + res_mail}), 201 
    
    except Error as e:
        return jsonify({"message": "Erreur lors de l'insertion en base de l'ajout d'élément", "erreur": str(e)  }), 500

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
    

#crée un mot de passe aléatoire avec un prefixe commun et une taille totale définie
def creer_mdp_outil(prefixe, taille_totale):

    longueur_restante = taille_totale - len(prefixe)

    #autorise les minuscules/majuscules + chiffres
    caracteres_possibles = string.ascii_letters + string.digits

    suffixe = ''.join(random.choices(caracteres_possibles, k=longueur_restante))

    return prefixe + suffixe


#envoi un mail au nouveau collaborateur à l'adresse mail renseigné pour lui signifier qu'un compte lui a été crée et pour lui transmettre son mdp
def envoi_mail_nouveau_collaborateur(email, mdp):
    mail = current_app.extensions['mail']
    msg = Message(
        subject="Nouveau compte sur les outils commerciaux",
        recipients=[email]
    )

    msg.body = f"""Bonjour,

    Votre compte sur les outils commerciaux a été créé avec succès.
    Vous pouvez vous connecter avec votre adresse e-mail et le mot de passe suivants :

    Email : {email}
    Mot de passe : {mdp}

    Nous vous recommandons de modifier ce mot de passe dès votre première connexion.

    Cordialement"""

    msg.html = """
        <p>Bonjour,</p>
        <p>
            Votre compte sur les outils commerciaux a été créé avec succès.
        </p>
        <p>
            Vous pouvez vous connecter avec votre adresse e-mail et le mot de passe suivants :
        </p>
        <p>
            <strong>Email :</strong> <span style="color: #000;">{email}</span>
        </p>
        <p>
            <strong>Mot de passe :</strong> <span style="color: #000;">{mdp}</span>
        </p>
        <p>
            Nous vous recommandons de modifier ce mot de passe dès votre première connexion.
        </p>

        <p>Cordialement</p>
        """.format(
            email=email,
            mdp=mdp
        )
    
    try:
        mail.send(msg)
    except Exception as e:
        return "Échec de l'envoi du mail"


    return "Mail envoyé"