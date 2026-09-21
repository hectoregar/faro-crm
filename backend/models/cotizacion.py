from database.db import db
from sqlalchemy import func

class Cotizacion(db.Model):
    __tablename__ = "cotizacion"

    __table_args__= (
        db.UniqueConstraint(
            "cliente_id", 
            "numero_cotizacion",
            name="uq_cotizacion_cliente_numero"
        ),
    )

    id = db.Column(db.Integer, primary_key=True)

    numero_cotizacion = db.Column(
        db.String(20),
        nullable=False
    )

    cliente_id = db.Column(
            db.Integer,
            db.ForeignKey("cliente.id"),
            nullable=False
        )

    nit_cliente = db.Column(
        db.String(20),
        nullable=False
    )

    nombre_cliente = db.Column(
        db.String(150),
        nullable=False
    )

    fecha = db.Column(
        db.DateTime,
        nullable=False,
        
    )

    valor_total = db.Column(
        db.Numeric(precision=10, scale=2),
        nullable=False
    )

    efectiva = db.Column(
        db.Boolean,
        nullable=True,
       
    )

    vendedor_cedula = db.Column(
        db.String(20),
        nullable=False
    )

    vendedor_nombre = db.Column(
        db.String(100),
        nullable=False
    )

    tipo_cotizacion = db.Column(
        db.String(20),
        nullable=False
    )

    detalle = db.Column(
        db.String(500),
        nullable=True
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

    cliente = db.relationship(
        "Cliente",
        back_populates="cotizaciones"
    )

    def to_dict(self):
        return {
            "id": self.id,
            "numero_cotizacion": self.numero_cotizacion,
            "cliente_id": self.cliente_id,
            "nit_cliente": self.nit_cliente,
            "nombre_cliente": self.nombre_cliente,
            "fecha": self.fecha.isoformat() if self.fecha else None,
            "valor_total": str(self.valor_total) if self.valor_total is not None else None,
            "efectiva": self.efectiva,
            "vendedor_cedula": self.vendedor_cedula,
            "vendedor_nombre": self.vendedor_nombre,
            "tipo_cotizacion": self.tipo_cotizacion,
            "detalle": self.detalle,
            "fecha_creacion": self.fecha_creacion.isoformat() if self.fecha_creacion else None,
            "fecha_actualizacion": self.fecha_actualizacion.isoformat() if self.fecha_actualizacion else None
        }