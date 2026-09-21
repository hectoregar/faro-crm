from flask import Blueprint, request 
from services.clientes_service import ClientesService
from utils.jwt import requiere_token

cliente_service = ClientesService()

clientes_bp = Blueprint('clientes', __name__, url_prefix='/api/clientes')

@clientes_bp.route('/',methods=['GET'])
@requiere_token
def get_clientes(payload):
    """
        Obtiene todos los clientes.
    """
    usuario_id=payload["usuario_id"]
    rol_id=payload["rol_id"]
    print(f"Usuario ID: {usuario_id}, Rol ID: {rol_id}")

@clientes_bp.route('/<int:cliente_id>', methods=['GET'])
@requiere_token
def get_cliente_por_id(cliente_id, payload):
    return cliente_service.obtener_por_id(cliente_id)


@clientes_bp.route('/', methods=['POST'])
@requiere_token
def crear_cliente(payload):

    """
        Crea un nuevo cliente.
    """
    data = request.get_json()

    return cliente_service.crear(data)

@clientes_bp.route('/<int:cliente_id>', methods=['PUT'])
@requiere_token
def actualizar_cliente(cliente_id, payload):
    data = request.get_json()

    return cliente_service.actualizar(cliente_id, data)

@clientes_bp.route('/<int:cliente_id>', methods=['DELETE'])
@requiere_token
def borrar_cliente(cliente_id, payload):
    return cliente_service.borrar(cliente_id)

