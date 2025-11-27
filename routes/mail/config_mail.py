
class config_mail():

    #configuration pour une adresse mail outlook
    MAIL_SERVER = 'smtp.office365.com'
    MAIL_PORT = 587
    MAIL_USE_TLS = True
    MAIL_USE_SSL = False
    
    MAIL_USERNAME = 'benjamin.coppens@astoriafinance.com'
    MAIL_PASSWORD = 'fgynvjbqvlzntbzp'

    MAIL_DEBUG = True
    MAIL_MAX_EMAILS = None
    MAIL_SUPPRESS_SEND = False
    MAIL_ASCII_ATTACHMENTS = False

    
    MAIL_DEFAULT_SENDER = ('Flask Mailer', 'benjamin.coppens@astoriafinance.com')