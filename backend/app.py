from flask import Flask
from config import Config
from database.db import db
import models   
from flask_migrate import Migrate

from routes.usuarios import usuarios_bp
from routes.health import health_bp
from routes.clientes import clientes_bp
from routes.cotizacion import cotizaciones_bp
from routes.seguimiento import seguimiento_bp
from routes.login import login_bp
from routes.auth import auth_bp
from routes.contacto import contacto_bp


app = Flask(__name__)

app.register_blueprint(health_bp)
app.register_blueprint(login_bp)
app.register_blueprint(clientes_bp)
app.register_blueprint(cotizaciones_bp)
app.register_blueprint(seguimiento_bp)
app.register_blueprint(usuarios_bp)
app.register_blueprint(auth_bp)
app.register_blueprint(contacto_bp)
app.config.from_object(Config)
db.init_app(app)
migrate = Migrate(app, db)


if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)