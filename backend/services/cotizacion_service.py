from repositories.cotizacion_repository import CotizacionRepository 
from models.cotizacion import Cotizacion

class CotizacionService:
    def __init__(self):
        self.repository = CotizacionRepository()

    def obtener_cotizaciones(self):
        return {
            "status": "success",
            "message": "Servicio de cotizaciones funcionando",
            "data": []
        }

    def obtener_todos(self):
        cotizaciones = self.repository.obtener_todos()
        return {
            "status": "success",
            "message": "Cotizaciones obtenidas correctamente",
            "data": [cotizacion.to_dict() for cotizacion in cotizaciones]
        }

    def obtener_por_id(self, cotizacion_id):
        cotizacion = self.repository.obtener_por_id(cotizacion_id)
        if cotizacion:
            return {
                "status": "success",
                "message": "Cotización obtenida correctamente",
                "data": cotizacion.to_dict()
            }
        else:
            return {
                "status": "error",
                "message": "Cotización no encontrada",
                "data": None
            }
    def obtener_por_cliente(self, cliente_id):
        cotizaciones = self.repository.obtener_por_cliente(cliente_id)
        if cotizaciones:
            return {
                "status": "success",
                "message": "Cotizaciones obtenidas correctamente",
                "data": [cotizacion.to_dict() for cotizacion in cotizaciones]
            }
        else:
            return {
                "status": "error",
                "message": "No se encontraron cotizaciones para el cliente",
                "data": []
            }
    def sincronizar_desde_erp(self, data):

        cliente_id = data["cliente_id"]
        numero_cotizacion = data["numero_cotizacion"]   

        # Convertir el valor de efectiva que viene del ERP
        if data["efectiva"] == "S": 
           data["efectiva"]=True
        else: 
            data["efectiva"]=False

        cotizacion = self.repository.obtener_por_cliente_y_numero(
            cliente_id, 
            numero_cotizacion
        )
            
        if not cotizacion:
            cotizacion = Cotizacion(**data)
            self.repository.guardar(cotizacion)

            return {
                "status": "success",
                "message": "Cotización sincronizada correctamente",
                "data": cotizacion.to_dict()
            }
        else:
            campos_erp= [
                "numero_cotizacion",
                "cliente_id",
                "nit_cliente",
                "nombre_cliente",
                "fecha", 
                "valor_total",
                "efectiva",
                "vendedor_cedula", 
                "vendedor_nombre",
                "tipo_cotizacion",
                "detalle"
            ]
            for campo in campos_erp:
                if campo in data:
                    setattr(cotizacion, campo, data[campo])

            self.repository.guardar(cotizacion)        
           
            return {
                    "status": "success",
                    "message": "Cotización sincronizada correctamente",
                    "data": cotizacion.to_dict()
            }

    def sincronizar_lote_desde_erp(self, data):
        cotizaciones = data["cotizaciones"]
        resultados = [] 
        errores=[]

        for cotizacion_data in cotizaciones:
            try:
                resultado = self.sincronizar_desde_erp(cotizacion_data)
                resultados.append(resultado)    
                
            except Exception as e:
                errores.append({
                    "numero_cotizacion": cotizacion_data.get("numero_cotizacion", "Sin número"), 
                    "error": str(e)
                })
        if errores:
            if resultados:
                estado="partial"
                mensaje = "Algunas cotizaciones no se pudieron sincronizar"
                
            else:
                estado="error"
                mensaje = "Todas las cotizaciones fallaron"
        else:
            estado="success"
            mensaje = "Todas las cotizaciones se sincronizaron correctamente"
        return {
            "status": estado,
            "message": mensaje,
            "data": {"resultados": resultados, "errores": errores}
            }

        

            