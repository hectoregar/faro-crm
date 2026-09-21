from repositories.cliente_repository import ClienteRepository

class ClientesService:
    def __init__(self):
        self.repository = ClienteRepository()

    def obtener_clientes(self):
        return {
        "status": "success",
        "message": "Servicio de clientes funcionando",
        "data": []
        }

    def obtener_todos(self):
        clientes = self.repository.obtener_todos()
        return {
            "status": "success",
            "message": "Clientes obtenidos correctamente",
            "data": [cliente.to_dict() for cliente in clientes]
        }

    def obtener_por_id(self, cliente_id):
        cliente = self.repository.obtener_por_id(cliente_id)
        if cliente:
            return {
                "status": "success",
                "message": "Cliente obtenido correctamente",
                "data": cliente.to_dict()
            }
        else:
            return {
                "status": "error",
                "message": "Cliente no encontrado",
                "data": None
            }
    def crear(self, data):
        cliente = self.repository.crear(data)
        return {
            "status": "success",
            "message": "Cliente creado correctamente",
            "data": cliente.to_dict()
        }
    def actualizar(self, cliente_id, data):
        cliente = self.repository.actualizar(cliente_id, data)
        return {
            "status": "success",
            "message": "Cliente actualizado correctamente",
            "data": cliente.to_dict()
        }

    def borrar(self, cliente_id):
        cliente = self.repository.borrar(cliente_id)
        return {
            "status": "success",
            "message": "Cliente borrado correctamente",
            "data": cliente.to_dict() if cliente else None
        }





    
