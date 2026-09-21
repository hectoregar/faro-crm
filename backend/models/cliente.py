from datetime import datetime
from database.db import db

class Cliente(db.Model):
    __tablename__ = "cliente"

    id = db.Column(db.Integer, primary_key=True)

    nit = db.Column(
        db.String(20),
        unique=True,
        nullable=False
    )

    nombre = db.Column(
        db.String(150),
        nullable=False
    )

    telefono = db.Column(
        db.String(30),
        nullable=True
    )

    cultivo_id = db.Column(
        db.Integer,
        db.ForeignKey("cultivo.id"),
        nullable=True
    )

    responsable_id = db.Column(
        db.Integer,
        db.ForeignKey("usuario.id"),
        nullable=True
    )

    ciudad_id = db.Column(
        db.Integer,
        db.ForeignKey("ciudad.id"),
        nullable=True
    )

    nombre_comercial = db.Column(
        db.String(150),
        nullable=True
    )

    direccion = db.Column(
        db.String(200)
    )

    cod_ciudad = db.Column(
        db.String(20)
    )

    email = db.Column(
        db.String(120)
    )

    pais = db.Column(
        db.String(50)
    )

    ced_vend = db.Column(
        db.String(20)
    )

    cultivo_otro = db.Column(
        db.String(100)
    )

    observacion = db.Column(
        db.Text
    )

    tipo = db.Column(
        db.String(30)
    )

    estado = db.Column(
        db.String(30)
    )


    cotizaciones = db.relationship(
        "Cotizacion",
        back_populates="cliente"
    )

    def to_dict(self):
        return {
            "id": self.id,
            "nit": self.nit,
            "nombre": self.nombre,
            "nombre_comercial": self.nombre_comercial,
            "telefono": self.telefono,
            "direccion": self.direccion,
            "cod_ciudad": self.cod_ciudad,
            "ciudad_id": self.ciudad_id,
            "email": self.email,
            "pais": self.pais,
            "ced_vend": self.ced_vend,
            "cultivo_id": self.cultivo_id,
            "cultivo_otro": self.cultivo_otro,
            "responsable_id": self.responsable_id,
            "observacion": self.observacion,
            "tipo": self.tipo,
            "estado": self.estado
        }
