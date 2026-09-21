from database.db import db
from datetime import datetime


class Seguimiento(db.Model):
    __tablename__ = "seguimiento"

    id = db.Column(db.Integer, primary_key=True)

    cliente_id = db.Column(
        db.Integer,
        db.ForeignKey("cliente.id"),
        nullable=False
    )

    cotizacion_id = db.Column(
        db.Integer,
        db.ForeignKey("cotizacion.id"),
        nullable=True
    )

    tipo = db.Column(
        db.String(30),
        nullable=False
    )

    comentario = db.Column(
        db.Text,
        nullable=False
    )

    estado_nuevo = db.Column(
        db.String(30),
        nullable=False
    )

    proxima_gestion = db.Column(
        db.Date,
        nullable=True
    )

    fecha = db.Column(
        db.DateTime,
        nullable=False,
        default=datetime.utcnow
    )

    motivo_perdida_id = db.Column(
        db.Integer,
        nullable=True
    )

    motivo_perdida_nombre = db.Column(
        db.String(100),
        nullable=True
    )

    fecha_automatica_recontacto = db.Column(
        db.Boolean,
        nullable=False,
        default=False
    )

    fecha_creacion = db.Column(
        db.DateTime,
        nullable=False,
        default=datetime.utcnow
    )

    fecha_actualizacion = db.Column(
        db.DateTime,
        nullable=False,
        default=datetime.utcnow,
        onupdate=datetime.utcnow
    )

    def to_dict(self):
        return {
            "id": self.id,
            "cliente_id": self.cliente_id,
            "cotizacion_id": self.cotizacion_id,
            "tipo": self.tipo,
            "comentario": self.comentario,
            "estado_nuevo": self.estado_nuevo,
            "proxima_gestion": self.proxima_gestion.isoformat() if self.proxima_gestion else None,
            "fecha": self.fecha.isoformat() if self.fecha else None,
            "motivo_perdida_id": self.motivo_perdida_id,
            "motivo_perdida_nombre": self.motivo_perdida_nombre,
            "fecha_automatica_recontacto": self.fecha_automatica_recontacto,
            "fecha_creacion": self.fecha_creacion.isoformat() if self.fecha_creacion else None,
            "fecha_actualizacion": self.fecha_actualizacion.isoformat() if self.fecha_actualizacion else None
        }