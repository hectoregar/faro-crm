from repositories.contacto_repository import ContactoRepository

class ContactoService:
    def __init__(self):
        self.repository = ContactoRepository()

    def obtener_contactos(self):
        return {
            "status": "success",
            "message": "Servicio de contactos funcionando",
            "data": []
        }

    def obtener_todos(self):
        contactos = self.repository.obtener_todos()
        return {
            "status": "success",
            "message": "Contactos obtenidos correctamente",
            "data": [contacto.to_dict() for contacto in contactos]
        }

    def obtener_por_id(self, contacto_id):
        contacto = self.repository.obtener_por_id(contacto_id)
        if contacto:
            return {
                "status": "success",
                "message": "Contacto obtenido correctamente",
                "data": contacto.to_dict()
            }
        else:
            return {
                "status": "error",
                "message": "Contacto no encontrado",
                "data": None
            }

    def crear(self, data):
        contacto = self.repository.crear(data)
        return {
            "status": "success",
            "message": "Contacto creado correctamente",
            "data": contacto.to_dict()
        }

    def actualizar(self, contacto_id, data):
        contacto = self.repository.actualizar(contacto_id, data)
        return {
            "status": "success",
            "message": "Contacto actualizado correctamente",
            "data": contacto.to_dict()
        }

    def borrar(self, contacto_id):
        contacto = self.repository.borrar(contacto_id)
        return {
            "status": "success",
            "message": "Contacto borrado correctamente",
            "data": contacto.to_dict() if contacto else None
        }