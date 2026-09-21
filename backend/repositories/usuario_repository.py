from models.usuario import Usuario


class UsuarioRepository:

    @staticmethod
    def obtener_todos():
        """
        Retorna todos los usuarios registrados.
        """
        return Usuario.query.all()

    @staticmethod
    def obtener_por_id(usuario_id):
        """
        Retorna un usuario por su ID.
        """
        return Usuario.query.get(usuario_id)

    
    @staticmethod
    def obtener_por_email(email):
        """
        Busca un usuario por correo electrónico.
        """
        return Usuario.query.filter_by(email=email).first()


    @staticmethod
    def obtener_por_cedula(cedula):
        """
        Retorna un usuario por su número de cédula.
        """
        return Usuario.query.filter_by(cedula=cedula).first()

    @staticmethod
    def crear(usuario):
        """
        Guarda un nuevo usuario.
        """
        from database.db import db

        db.session.add(usuario)
        db.session.commit()

        return usuario

    @staticmethod
    def actualizar():
        """
        Confirma los cambios realizados.
        """
        from database.db import db

        db.session.commit()

    @staticmethod
    def eliminar(usuario):

        """
    Repository: se encarga de interactuar con la base de datos.
    Aquí se modifica el usuario y se confirma el cambio con commit.
    Elimina logicamente un usuario estableciendo su campo activo en False.
    """
        from database.db import db

      
        usuario.activo = False

        # Guardar el cambio en la base de datos
        db.session.commit()

        
    @staticmethod
    def guardar():
        from database.db import db
        db.session.commit()

   