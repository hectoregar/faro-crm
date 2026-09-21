class Config:
    SQLALCHEMY_DATABASE_URI = (
        "mysql+pymysql://faro_user:Faro2026!*.@localhost/faro_crm"
    )
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    JWT_SECRET_KEY = "FARO-CRM-clave-temporal-2026"