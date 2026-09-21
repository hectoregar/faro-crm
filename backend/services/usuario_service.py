from repositories.usuario_repository import UsuarioRepository
from utils.password import verificar_password
from models.usuario import Usuario
from utils.password import hash_password


class UsuarioService:

    @staticmethod
    def obtener_todos():
        """
        Obtiene todos los usuarios.
        """
        return UsuarioRepository.obtener_todos()

    @staticmethod
    def obtener_por_id(usuario_id):
        """
        Obtiene un usuario por su ID.
        """
        return UsuarioRepository.obtener_por_id(usuario_id)

    @staticmethod
    def obtener_por_email(email):
        """
        Obtiene un usuario por su correo electrónico.
        """
        return UsuarioRepository.obtener_por_email(email)

    @staticmethod
    def obtener_por_cedula(cedula):
        """
        Obtiene un usuario por su número de cédula.
        """
        return UsuarioRepository.obtener_por_cedula(cedula)

    @staticmethod
    def crear(datos_usuario):
        """
        Crea un nuevo usuario.
        """

        # Validar cédula
        if UsuarioRepository.obtener_por_cedula(datos_usuario["cedula"]):
            raise ValueError("La cédula ya se encuentra registrada.")

        # Validar correo
        if UsuarioRepository.obtener_por_email(datos_usuario["email"]):
            raise ValueError("El correo ya se encuentra registrado.")

        usuario = Usuario(
            rol_id=datos_usuario["rol_id"],
            cargo_id=datos_usuario["cargo_id"],
            cedula=datos_usuario["cedula"],
            nombres=datos_usuario["nombres"],
            apellidos=datos_usuario["apellidos"],
            email=datos_usuario["email"],
            password_hash=hash_password(datos_usuario["password"]),
            telefono=datos_usuario.get("telefono"),
            activo=True
        )

        return UsuarioRepository.crear(usuario)

   
    @staticmethod
    def eliminar(usuario):
        """
        Elimina un usuario.
        """
        UsuarioRepository.eliminar(usuario)

    @staticmethod
    def autenticar(email, password):
        """
        Autentica un usuario.
        """
        usuario = UsuarioRepository.obtener_por_email(email)

        if usuario is None:
            return None

        if not verificar_password(password, usuario.password_hash):
            return None

        return usuario

    @staticmethod
    def actualizar(usuario_id, datos):
    
        usuario = UsuarioRepository.obtener_por_id(usuario_id)
    
        if usuario is None:
                raise ValueError("Usuario no encontrado.")
    
        if (
            usuario.email != datos["email"]
            and UsuarioRepository.obtener_por_email(datos["email"])
        ):
            raise ValueError("El correo ya existe.")

        if (
            usuario.cedula != datos["cedula"]
            and UsuarioRepository.obtener_por_cedula(datos["cedula"])
        ):
            raise ValueError("La cédula ya existe.")

        usuario.rol_id = datos["rol_id"]
        usuario.cargo_id = datos["cargo_id"]
        usuario.cedula = datos["cedula"]
        usuario.nombres = datos["nombres"]
        usuario.apellidos = datos["apellidos"]
        usuario.email = datos["email"]
        usuario.telefono = datos.get("telefono")
        usuario.activo = datos["activo"]

        UsuarioRepository.actualizar()

        return usuario