from datetime import datetime
from database.db import db

class RolPermiso(db.Model): 
    __tablename__ = "rol_permiso"

    id = db.Column(db.Integer, primary_key=True)

    rol_id = db.Column(
        db.Integer,
        db.ForeignKey("rol.id"),
        nullable=False
    )

    permiso_id = db.Column(
        db.Integer,
        db.ForeignKey("permiso.id"),
        nullable=False
    )

    rol = db.relationship(
    "Rol",
    back_populates="roles_permisos"
)

    permiso = db.relationship(
    "Permiso",
    back_populates="roles_permisos"
)


    fecha_creacion = db.Column(
        db.DateTime,
        default=datetime.utcnow
    )

    fecha_actualizacion = db.Column(
        db.DateTime,
        default=datetime.utcnow,
        onupdate=datetime.utcnow
    )