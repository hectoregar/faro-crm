from flask import Blueprint, request

from services.usuario_service import UsuarioService
from utils.response import success_response, error_response
from utils.jwt import generar_token

login_bp = Blueprint("login", __name__, url_prefix="/api/login")


@login_bp.route("/", methods=["POST"])
def login():

    datos = request.get_json()

    email = datos.get("email")
    password = datos.get("password")

    usuario = UsuarioService.autenticar(email, password)

    if usuario is None:
        return error_response(
            "Usuario o contraseña incorrectos",
            401
        )

    token = generar_token(usuario.id, usuario.rol_id)

    return success_response(
        {
            "id": usuario.id,
            "nombres": usuario.nombres,
            "apellidos": usuario.apellidos,
            "email": usuario.email,
            "rol_id": usuario.rol_id,
            "token": token
        },
        "Inicio de sesión exitoso"
    )