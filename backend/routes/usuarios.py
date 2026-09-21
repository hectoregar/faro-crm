from flask import Blueprint, request
from utils.jwt import requiere_token
from services.usuario_service import UsuarioService
from utils.response import success_response, error_response



usuarios_bp = Blueprint("usuarios", __name__, url_prefix="/api/usuarios")


@usuarios_bp.route("/", methods=["GET"])
@requiere_token
def obtener_usuarios(payload):
    

    usuarios = UsuarioService.obtener_todos()

    data = []

    for usuario in usuarios:
        data.append({
        "id": usuario.id,
        "rol_id": usuario.rol_id,
        "cargo_id": usuario.cargo_id,
        "cedula": usuario.cedula,
        "nombres": usuario.nombres,
        "apellidos": usuario.apellidos,
        "email": usuario.email,
        "telefono": usuario.telefono,
        "activo": usuario.activo
        })

    return success_response(
        data,
        "Usuarios obtenidos correctamente"
    )

@usuarios_bp.route("/", methods=["POST"])
def crear_usuario():

    datos_usuario = request.get_json()

    try:
        usuario = UsuarioService.crear(datos_usuario)

        return success_response(
            {
                "id": usuario.id,
                "cedula": usuario.cedula,
                "nombre": f"{usuario.nombres} {usuario.apellidos}"
            },
            "Usuario creado correctamente",
            201
        )

    except ValueError as e:
        return error_response(str(e), 400)

    except Exception as e:
        raise

@usuarios_bp.route("/<int:usuario_id>", methods=["PUT"])
def actualizar_usuario(usuario_id):

    datos = request.get_json()

    try:

        usuario = UsuarioService.actualizar(usuario_id, datos)

        return success_response(
            {
                "id": usuario.id,
                "nombre": f"{usuario.nombres} {usuario.apellidos}"
            },
            "Usuario actualizado correctamente."
        )

    except ValueError as e:
        return error_response(str(e), 400)

    except Exception as e:
     raise

@usuarios_bp.route("/<int:usuario_id>", methods=["DELETE"])
def eliminar_usuario(usuario_id):

    usuario = UsuarioService.obtener_por_id(usuario_id)

    if usuario is None:
        return error_response("Usuario no encontrado.",404)

    UsuarioService.eliminar(usuario)

    return success_response(
        None,
        "Usuario eliminado correctamente."
    )

@usuarios_bp.route("/<int:usuario_id>", methods=["GET"])
@requiere_token
def obtener_usuario(usuario_id, payload):
   
    usuario = UsuarioService.obtener_por_id(usuario_id)

    if usuario is None:
        return error_response("Usuario no encontrado.", 404)

    return success_response(
        {
            "id": usuario.id,
            "rol_id": usuario.rol_id,
            "cargo_id": usuario.cargo_id,
            "cedula": usuario.cedula,
            "nombres": usuario.nombres,
            "apellidos": usuario.apellidos,
            "email": usuario.email,
            "telefono": usuario.telefono,
            "activo": usuario.activo
        },
        "Usuario obtenido correctamente"
    )