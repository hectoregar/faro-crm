from models.cliente import Cliente
from database.db import db

class ClienteRepository:
    def __init__(self):
        self.model = Cliente

    def obtener_todos(self):
        return self.model.query.all()

    def obtener_por_id(self, cliente_id):
        return self.model.query.get(cliente_id)

    def crear(self, data):
        cliente = self.model(**data)
        db.session.add(cliente)
        db.session.commit()
        return cliente

    def actualizar(self, cliente_id, data):
        cliente = self.obtener_por_id(cliente_id)
        if cliente:
            for key, value in data.items():
                setattr(cliente, key, value)
            db.session.commit()
        return cliente

    def borrar(self, cliente_id):
        cliente = self.obtener_por_id(cliente_id)
        if cliente:
            cliente.estado = "INACTIVO"  # Cambiar el estado a "INACTIVO" en lugar de eliminarlo físicamente
            db.session.commit()
        return cliente