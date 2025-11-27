from flask import Flask, render_template_string, Blueprint

inscription_formation_bp = Blueprint('inscription_Form', __name__)
@inscription_formation_bp.route('/formation/crea/inscription')
def valider_compte():
    return render_template_string("""
    <!DOCTYPE html>
    <html lang="fr">
    <head>
        <meta charset="UTF-8">
        <title>Inscription à une formation</title>
        <style>
            body {
                display: flex;
                flex-direction: column;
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
                                  
            .container-mail .container-btn{
                width:100%;
                display :flex;
                justify-content : center;
                gap: 30px;
                flex-direction : row;
            }
                                  
            .container-mail .container-btn .btn{
                width: 20%;
                padding: 15px;
                margin-top: 20px;
                cursor: pointer;
            }
        </style>
    </head>
    <body>
        <div class='container-mail'>
        <h2>Je participe à la formation : </h2>
        <div class="container-btn">
            <button class='btn' onClick="resultatParticipant()"> OUI</button>
            <button class='btn'> NON</button>
        </div>
        </div>
    </body>
    </html>
    """)


def resultatParticipant():
    print("dans la fonction de résultat")


"""TODO Ajoute le code SQL pour ajouter le collaborateur dans la base"""