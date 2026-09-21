from flask import Blueprint, request
from services.seguimiento_service import SeguimientoService
from utils.jwt import requiere_token

seguimiento_service = SeguimientoService()

seguimiento_bp = Blueprint('seguimiento', __name__, url_prefix='/api/seguimiento')  

@seguimiento_bp.route('/', methods=['GET'])
@requiere_token
def obtener_seguimientos(payload):
    """
        Obtiene todos los seguimientos.
    """
    return seguimiento_service.obtener_todos()

@seguimiento_bp.route('/<int:seguimiento_id>', methods=['GET'])
@requiere_token
def obtener_por_id(seguimiento_id, payload):
    return seguimiento_service.obtener_por_id(seguimiento_id)


@seguimiento_bp.route('/cliente/<int:cliente_id>', methods=['GET'])
@requiere_token
def obtener_por_cliente(payload, cliente_id):
    return seguimiento_service.obtener_por_cliente(cliente_id)


@seguimiento_bp.route('/', methods=['POST'])
@requiere_token
def crear(payload):
    data = request.get_json()
    return seguimiento_service.crear(data)

@seguimiento_bp.route('/<int:seguimiento_id>', methods=['PUT'])
@requiere_token
def actualizar_seguimiento(seguimiento_id, payload):
    data = request.get_json()
    return seguimiento_service.actualizar(seguimiento_id, data)

