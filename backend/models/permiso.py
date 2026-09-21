from datetime import datetime

from database.db import db


class Permiso(db.Model):
    __tablename__ = "permiso"

    id = db.Column(db.Integer, primary_key=True)

    nombre = db.Column(
        db.String(100),
        unique=True,
        nullable=False
    )

    descripcion = db.Column(
        db.String(255)
    )

    activo = db.Column(
        db.Boolean,
        nullable=False,
        default=True
    )

    roles_permisos = db.relationship(
    "RolPermiso",
    back_populates="permiso",
    cascade="all, delete-orphan"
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