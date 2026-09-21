import jwt
from config import Config
from functools import wraps
from flask import request, jsonify

def generar_token(usuario_id, rol_id):
    """
    Genera un token JWT a partir del payload proporcionado.
    """
    payload={
        "usuario_id": usuario_id,
        "rol_id": rol_id    
     }
    token = jwt.encode(
        payload, 
        Config.JWT_SECRET_KEY, algorithm="HS256"
     )
    return token

def verificar_token(token):
    """
    Verifica un token JWT y retorna el payload si es válido.
    """
    try:
        payload = jwt.decode(
            token, 
            Config.JWT_SECRET_KEY, 
            algorithms=["HS256"]
        )
        return payload
    except jwt.ExpiredSignatureError:
        return None
    except jwt.InvalidTokenError:
        return None


def requiere_token(func):   
        """
        Decorador para proteger rutas que requieren autenticación.
        """
        @wraps(func)
        def wrapper(*args, **kwargs):
            token = request.headers.get("Authorization")
            if not token:
                return jsonify({"message": "Token no proporcionado"}), 401
    
            if not token.startswith("Bearer "):
                   return jsonify({"message": "Token inválido"}), 401
    
            token = token[7:]  # Eliminar el prefijo "Bearer "
    
            payload = verificar_token(token)
            if not payload:
                return jsonify({"message": "Token inválido o expirado"}), 401
                
            return func(*args, payload=payload, **kwargs)
            
        return wrapper
        