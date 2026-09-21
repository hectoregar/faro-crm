from models.contacto import Contacto
from database.db import db

class ContactoRepository:
    def __init__(self):
        self.model = Contacto

    def obtener_todos(self):
        return self.model.query.all()

    def obtener_por_id(self, contacto_id):
        return self.model.query.get(contacto_id)

    def crear(self, data):
        contacto = self.model(**data)
        db.session.add(contacto)
        db.session.commit()
        return contacto

    def actualizar(self, contacto_id, data):
        contacto = self.obtener_por_id(contacto_id)
        if contacto:
            for key, value in data.items():
                setattr(contacto, key, value)
            db.session.commit()
        return contacto

    def borrar(self, contacto_id):
        contacto = self.obtener_por_id(contacto_id)
        if contacto:
            contacto.estado = "INACTIVO"  # Cambiar el estado a "INACTIVO" en lugar de eliminarlo físicamente
            db.session.commit()
        return contacto