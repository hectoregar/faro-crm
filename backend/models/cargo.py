from datetime import datetime

from database.db import db


class Cargo(db.Model):
    __tablename__ = "cargo"

    id = db.Column(db.Integer, primary_key=True)

    nombre = db.Column(db.String(80), unique=True, nullable=False)

    descripcion = db.Column(db.String(255))

    activo = db.Column(db.Boolean, nullable=False, default=True)

    fecha_creacion = db.Column(
        db.DateTime,
        default=datetime.utcnow
    )

    fecha_actualizacion = db.Column(
        db.DateTime,
        default=datetime.utcnow,
        onupdate=datetime.utcnow
    )

    usuarios = db.relationship(
        "Usuario",
        foreign_keys="Usuario.cargo_id",
        back_populates="cargo"
)