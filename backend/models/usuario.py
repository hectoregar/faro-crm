from datetime import datetime
from database.db import db


class Usuario(db.Model):
    __tablename__ = "usuario"

    id = db.Column(db.Integer, primary_key=True)

    rol_id = db.Column(db.Integer, db.ForeignKey("rol.id"), nullable=False)
    cargo_id = db.Column(db.Integer, db.ForeignKey("cargo.id"), nullable=False)

    cedula = db.Column(db.String(20), unique=True, nullable=False)
    nombres = db.Column(db.String(100), nullable=False)
    apellidos = db.Column(db.String(100), nullable=False)

    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)

    telefono = db.Column(db.String(30))

    activo = db.Column(db.Boolean, nullable=False, default=True)

    ultimo_acceso = db.Column(db.DateTime)

    usuario_creacion = db.Column(db.Integer)
    usuario_actualizacion = db.Column(db.Integer)

    fecha_creacion = db.Column(
        db.DateTime,
        default=datetime.utcnow
    )

    fecha_actualizacion = db.Column(
        db.DateTime,
        default=datetime.utcnow,
        onupdate=datetime.utcnow
    )

    rol = db.relationship(
        "Rol",
        back_populates="usuarios"
    )

    cargo = db.relationship(
    "Cargo",
    back_populates="usuarios"
    )