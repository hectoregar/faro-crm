from database.db import db
from sqlalchemy import func

class Contacto(db.Model):
    __tablename__ = "contacto"

    id = db.Column(db.Integer, primary_key=True)

    nombre = db.Column(
        db.String(150),
        nullable=False
    )

    cargo= db.Column(
        db.String(100),
        nullable=True
    )

    celular = db.Column(
        db.String(30),
        nullable=True
    )

    email = db.Column(
        db.String(120)
    )

    cliente_id = db.Column(
        db.Integer,
        db.ForeignKey("cliente.id"),
        nullable=False
    )

    estado = db.Column(
        db.String(30),
        nullable=True,
        default="ACTIVO",
        server_default="ACTIVO"
    )

    fecha_creacion = db.Column(
        db.DateTime,
        nullable=False,
        server_default=func.current_timestamp(),
    )

    fecha_actualizacion = db.Column(
        db.DateTime,
        nullable=False,
        server_default=func.current_timestamp(),
        onupdate=func.current_timestamp()
    )
    def to_dict(self):
        return {
            "id": self.id,
            "cliente_id": self.cliente_id,
            "nombre": self.nombre,
            "cargo": self.cargo,
            "celular": self.celular,
            "email": self.email,
            "estado": self.estado,
            "fecha_creacion": self.fecha_creacion.isoformat() if self.fecha_creacion else None,
            "fecha_actualizacion": self.fecha_actualizacion.isoformat() if self.fecha_actualizacion else None
        }