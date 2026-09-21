from database.db import db
from sqlalchemy import func

class Ciudad(db.Model):
    __tablename__ = "ciudad"
    id = db.Column(db.Integer, primary_key=True)
    codigo_erp = db.Column(
        db.String(20),
        unique=True,
        nullable=False
    )

    nombre = db.Column(
        db.String(100),
        nullable=False
    )

    estado = db.Column(
        db.Boolean,
        nullable=False,
        default=True
    )

    fecha_creacion = db.Column(
        db.DateTime,
        nullable=False,
        server_default=func.current_timestamp()
    )

    fecha_actualizacion = db.Column(
        db.DateTime,
        nullable=False,
        server_default=func.current_timestamp(),
        onupdate=func.current_timestamp()
    )
