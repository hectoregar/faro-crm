from models.seguimiento import Seguimiento
from database.db import db

class SeguimientoRepository:
    def __init__(self):
        self.model = Seguimiento

    def obtener_todos(self):
        return self.model.query.all()

    def obtener_por_id(self, seguimiento_id):
        return self.model.query.get(seguimiento_id)

    def obtener_por_cliente(self, cliente_id):
        return self.model.query.filter_by(cliente_id=cliente_id).all()

    def actualizar(self, seguimiento_id, data):
        seguimiento = self.obtener_por_id(seguimiento_id)
        if seguimiento:
            for key, value in data.items():
                setattr(seguimiento, key, value)
            db.session.commit()
        return seguimiento

    def crear(self, data):
        seguimiento = self.model(**data)
        db.session.add(seguimiento)
        db.session.commit()
        return seguimiento

    