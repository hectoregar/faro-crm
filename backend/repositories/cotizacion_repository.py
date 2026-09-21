from models.cotizacion import Cotizacion
from database.db import db

class CotizacionRepository:
    def __init__(self):
        self.model = Cotizacion

    def obtener_todos(self):
        return self.model.query.all()

    def obtener_por_id(self, cotizacion_id):
        return self.model.query.get(cotizacion_id)

    def obtener_por_cliente_y_numero(
        self, 
        cliente_id,
        numero_cotizacion
        ):
        return self.model.query.filter_by(
            cliente_id=cliente_id,
            numero_cotizacion=numero_cotizacion
        ).first()
    
    def obtener_por_cliente(
        self, cliente_id):
        return self.model.query.filter_by(cliente_id=cliente_id).all()

    def guardar(self, cotizacion):
        db.session.add(cotizacion)
        db.session.commit()
        return cotizacion

    