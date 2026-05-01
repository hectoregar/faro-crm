import React, { useEffect, useState } from "react";
import { Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import "../styles/Clientes.css";

const Clientes = () => {
  const navigate = useNavigate();

  // Datos simulados por ahora
  const clientes = [
    { id: "9001", nombre: "Cliente A" },
    { id: "9002", nombre: "Cliente B" }
  ];
  const [seguimientos, setSeguimientos] = useState([]);
  const [cotizaciones, setCotizaciones] = useState([]);
 
  useEffect(() => {
    const dataSeg = JSON.parse(localStorage.getItem("seguimientos-prod")) || [];
    const dataCot = JSON.parse(localStorage.getItem("cotizaciones-prod")) || [];

    setSeguimientos(dataSeg);
    setCotizaciones(dataCot);
  }, []);
  
  const getEstadoCliente = (clienteId) => {

  const segCliente = seguimientos
    .filter(s => s.clienteId === clienteId)
    .sort((a, b) =>
      new Date(b.fecha) - new Date(a.fecha)
    );

  if (segCliente.length === 0) return "green";

  const ultimo = segCliente[0];

  if (!ultimo.proximaGestion) return "green";

  const hoy = new Date();
  hoy.setHours(0,0,0,0);

  const fechaGestion = new Date(ultimo.proximaGestion);
  fechaGestion.setHours(0,0,0,0);

  if (fechaGestion < hoy) return "red";

  if (fechaGestion.getTime() === hoy.getTime()) {
    return "orange";
  }

  return "green";
};

  const getUltimoComentario = (clienteId) => {
    const segCliente = seguimientos.filter(
      s => s.clienteId === clienteId
    );

    if (segCliente.length === 0) return "Sin seguimientos";

    return segCliente[segCliente.length - 1].comentario;
  };

  const getCotizacionesAbiertas = (clienteId) => {
  return cotizaciones.filter(
    c =>
      c.clienteId === clienteId &&
      c.estado !== "Ganada" &&
      c.estado !== "Perdida"
  ).length;
  };
  return (
   <>
      <h3>Clientes</h3>

      
      {clientes.map((cliente) => {

      const estado = getEstadoCliente(cliente.id);

      return (

        <div
        key={cliente.id}
        className={`cliente-card cliente-${estado}`}
      >

        <h5>{cliente.nombre}</h5>

        <div>
          <strong>Último seguimiento:</strong>{" "}
          {getUltimoComentario(cliente.id)}
        </div>

        <div>
          <strong>Cotizaciones abiertas:</strong>{" "}
          {getCotizacionesAbiertas(cliente.id)}
        </div>

        <Button
          style={{ marginTop: "10px" }}
          onClick={() => navigate(`/cliente/${cliente.id}`)}
        >
        Gestión
      </Button>

    </div>

  );

  
  })}
  </>
);
};

export default Clientes;
