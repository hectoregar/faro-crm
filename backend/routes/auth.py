from flask import Blueprint, request
from services.usuario_service import UsuarioService
from utils.response import success_response, error_response 
from utils.jwt import generar_token, requiere_token


auth_bp = Blueprint('auth', __name__, url_prefix='/api/auth')
@auth_bp.route('/login', methods=['POST'])
def login():
    
    datos = request.get_json()
    usuario = UsuarioService.autenticar(
       datos["email"], 
       datos["password"])

   
     
    if usuario is None:
       return error_response(" Credenciales Incorrectas", 401)

    if not usuario.activo:
       return error_response("Usuario inactivo comuniquese con el admon", 401) 

    token = generar_token(usuario.id, usuario.rol_id)  

    return success_response(
      {
      "nombres": usuario.nombres,
      "apellidos": usuario.apellidos,
      "email":usuario.email,
      "rol_nombre": usuario.rol.nombre,
      "activo": usuario.activo,
      "token": token
      },
      "Inicio de sesión exitoso", 200
      )

@auth_bp.route("/prueba", methods=["GET"])
@requiere_token
def prueba(payload):     
    return success_response(
      {
        "usuario_id": payload["usuario_id"], 
        "rol": payload["rol_id"]
      },
      "usuario válidad correctamente"
    )