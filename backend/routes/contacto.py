from flask import Blueprint, request
from services.contactos_service import ContactoService
from utils.jwt import requiere_token

contacto_service = ContactoService()

contacto_bp = Blueprint('contacto', __name__, url_prefix='/api/contactos')


@contacto_bp.route('/', methods=['GET'])
@requiere_token
def get_contactos(payload):
    """
    Endpoint para obtener todos los contactos.
    """
    return contacto_service.obtener_todos()

@contacto_bp.route('/<int:contacto_id>', methods=['GET'])
@requiere_token
def get_contacto_por_id(contacto_id, payload):
    """
    Endpoint para obtener un contacto por su ID.
    """
    return contacto_service.obtener_por_id(contacto_id)

@contacto_bp.route('/', methods=['POST'])
@requiere_token
def crear_contacto(payload):

    data = request.get_json()
    return contacto_service.crear(data)
@contacto_bp.route('/<int:contacto_id>', methods=['PUT'])
@requiere_token
def actualizar_contacto(contacto_id, payload):
    """
    Endpoint para actualizar un contacto por su ID.
    """
    data = request.get_json()
    return contacto_service.actualizar(contacto_id, data)

@contacto_bp.route('/<int:contacto_id>', methods=['DELETE'])
@requiere_token
def eliminar_contacto(payload, contacto_id):
    """
    Endpoint para eliminar un contacto por su ID.
    """
    return contacto_service.borrar(contacto_id)