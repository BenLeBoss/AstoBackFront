from flask import Flask, Blueprint, jsonify, request, current_app
from flask_mail import Mail, Message
from app.BDD.database import get_Database_connection

new_user_bp = Blueprint('creation_profil_mail', __name__)

@new_user_bp.route('/newuser_crea', methods=['POST', 'OPTIONS'])
def creation_profil_mail():
    if request.method == 'OPTIONS':
        return '', 200  # Répondre OK à la requête preflight

    data = request.get_json()
    if not data:
        return jsonify({"error": "Aucune donnée JSON reçue"}), 400

    nom_recu = data.get('nom')
    prenom_recu = data.get('prenom')
    telephone_recu = data.get('telephone')
    email_recu = data.get('email')
    motdepasse_recu = data.get('motdepasse')

    if verification_profil(data.get('email')):
        return jsonify({"error": "Cette adresse mail est déjà utilisée pour un compte utilisateur"}), 400


    mail = current_app.extensions['mail']
    msg = Message(
        subject="NOUVEAU COMPTE A VALIDER",
        recipients=['benjamin.coppens@astoriafinance.com']
    )

    msg.body = "Compte à valider \n\n Cette personne essaye de se créer un compte pour accéder aux outils commerciaux sur le sharepoint\n\n Nom : " + nom_recu + "   " + prenom_recu + "\ntelephone : " + telephone_recu + "\nmail : " + email_recu + "\n\n\nValider la création du compte ?"
    msg.html = """
        <h2>Compte à valider</h2>
        <p>Cette personne essaye de se créer un compte pour accéder aux outils commerciaux sur le SharePoint</p>
        <p><strong>Nom :</strong> {nom}<br>
        <strong>Prénom :</strong> {prenom}<br>
        <strong>Email :</strong> {email}<br>
        <strong>Téléphone :</strong> {telephone}</p>

         <a href="http://127.0.0.1:5000/api/validation" 
            style="display:inline-block;padding:20px 30px;font-size:16px;
                    color:#fff;background-color:#007bff;text-decoration:none;
                    border-radius:5px;">
            Valider le compte
        </a>
        """.format(
            nom=nom_recu,
            prenom=prenom_recu,
            email=email_recu,
            telephone=telephone_recu
            )
    
    try:
        mail.send(msg)
    except Exception as e:
        return jsonify({"error": f"Échec de l'envoi du mail : {str(e)}"}), 500


    return jsonify({"message" : "Demande envoyée"}),200
  
  
#Vérifie si l'adresse mail renseigné sur le web n'existe pas déjà pour un autre compte
def verification_profil(email):
    conn = get_Database_connection()
    request = "SELECT * FROM `tcollaborateur` WHERE MAIL = %s"
    cursor = conn.cursor()
    cursor.execute(request, (email,))

    utilisateur = cursor.fetchone()
    cursor.close()

    if utilisateur:
        return True
    else:
        return False