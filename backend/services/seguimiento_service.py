from repositories.seguimiento_repository import SeguimientoRepository

class SeguimientoService:
    def __init__(self):
        self.repository = SeguimientoRepository()

    def obtener_seguimientos(self):
        return {
            "status": "success",
            "message": "Servicio de seguimientos funcionando",
            "data": []
        }

    def obtener_todos(self):
        seguimientos = self.repository.obtener_todos()
        return {
            "status": "success",
            "message": "Seguimientos obtenidos correctamente",
            "data": [seguimiento.to_dict() for seguimiento in seguimientos]
        }

    def obtener_por_id(self, seguimiento_id):
        seguimiento = self.repository.obtener_por_id(seguimiento_id)
        if seguimiento:
            return {
                "status": "success",
                "message": "Seguimiento obtenido correctamente",
                "data": seguimiento.to_dict()
            }
        else:
            return {
                "status": "error",
                "message": "Seguimiento no encontrado",
                "data": None
            }

    def obtener_por_cliente(self, cliente_id):
        seguimientos = self.repository.obtener_por_cliente(cliente_id)
        return {
            "status": "success",
            "message": "Seguimientos obtenidos correctamente",
            "data": [seguimiento.to_dict() for seguimiento in seguimientos]
        }

    def actualizar(self, seguimiento_id, data):
        seguimiento = self.repository.actualizar(seguimiento_id, data)
        if seguimiento:
            return {
                "status": "success",
                "message": "Seguimiento actualizado correctamente",
                "data": seguimiento.to_dict()
            }
        else:
            return {
                "status": "error",
                "message": "Seguimiento no encontrado",
                "data": None
            }

    def crear(self, data):
        seguimiento = self.repository.crear(data)
        return {
            "status": "success",
            "message": "Seguimiento creado correctamente",
            "data": seguimiento.to_dict()
        }