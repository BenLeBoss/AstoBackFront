from flask import Flask, render_template_string, Blueprint

validation_mail_bp = Blueprint('validation_mail', __name__)

@validation_mail_bp.route('/validation')
def valider_compte():
    return render_template_string("""
    <!DOCTYPE html>
    <html lang="fr">
    <head>
        <meta charset="UTF-8">
        <title>Validation du compte</title>
        <style>
            body {
                display: flex;
                justify-content: center;
                align-items: center;
                height: 100vh;
                background-color: #f8f9fa;
                font-family: Arial, sans-serif;
            }
            h1 {
                font-size: 3em;
                color: #27466F;
            }
        </style>
    </head>
    <body>
        <h1>Compte utilisateur validé !</h1>
    </body>
    </html>
    """)


"""TODO Ajoute le code SQL pour ajouter le collaborateur dans la base"""