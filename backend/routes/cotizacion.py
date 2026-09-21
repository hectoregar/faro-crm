from flask import Blueprint, request
from services.cotizacion_service import CotizacionService
from utils.jwt import requiere_token

cotizacion_service = CotizacionService()

cotizaciones_bp = Blueprint(
    'cotizacion',
    __name__,
    url_prefix='/api/cotizacion'
)

@cotizaciones_bp.route('/', methods=['GET'])
@requiere_token
def obtener_cotizaciones(payload):
    return cotizacion_service.obtener_todos()



@cotizaciones_bp.route('/sincronizar', methods=['POST'])
@requiere_token
def sincronizar_cotizacion(payload):
    data = request.get_json()

    return cotizacion_service.sincronizar_desde_erp(data)       

@cotizaciones_bp.route('/sincronizar-lote', methods=['POST'])
@requiere_token
def sincronizar_lote_(payload):
    data = request.get_json()

    return cotizacion_service.sincronizar_lote_desde_erp(data)