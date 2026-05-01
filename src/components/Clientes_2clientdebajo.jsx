import React, { useEffect, useState } from "react";
import { Button, Modal, Form, Table } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import "../styles/Clientes.css";

const Clientes = () => {
  const navigate = useNavigate();

  const [clientes, setClientes] = useState([]);

  const [seguimientos, setSeguimientos] = useState([]);
  const [cotizaciones, setCotizaciones] = useState([]);
  const [showModalCliente, setShowModalCliente] =
        useState(false);

  const [formCliente, setFormCliente] =
  useState({

    nit: "",
    nombre: "",
    nombreComercial: "",
    telefono: "",
    email: "",
    ciudad: "",
    observacion: ""

  });

  const handleChangeCliente = (e) => {
    
  setFormCliente({

    ...formCliente,

    [e.target.name]: e.target.value

  });

};

const guardarProspecto = () => {

  const nuevoProspecto = {

    ...formCliente,

    tipo: "PROSPECTO",

    contactos: []

  };

  const nuevosClientes = [

    ...clientes,

    nuevoProspecto

  ];

  setClientes(nuevosClientes);

  localStorage.setItem(
    "clientes-prod",
    JSON.stringify(nuevosClientes)
  );

  setShowModalCliente(false);

  setFormCliente({
    nit: "",
    nombre:"",
    nombreComercial: "",
    telefono: "",
    email: "",
    ciudad: "",
    observacion: ""

  });

};

  useEffect(() => {
    const dataSeg = JSON.parse(localStorage.getItem("seguimientos-prod")) || [];
    const dataCot = JSON.parse(localStorage.getItem("cotizaciones-prod")) || [];
    const dataClientes = JSON.parse(localStorage.getItem("clientes-prod")) || [];
    /*const dataClientes = [

    {
      id: "9001",

      razonSocial: "Cliente A SAS",

      nombreComercial: "Distribuidora Cliente A",

      nit: "9001",

      telefono: "3001234567",

      tipo: "CLIENTE",

      contactos: []
    },

    {
      id: "9002",

      razonSocial: "Cliente B SAS",

      nombreComercial: "Importadora Cliente B",

      nit: "9002",

      telefono: "3009876543",

      tipo: "CLIENTE",

      contactos: []
    }

  ];
*/



    setClientes(dataClientes);
    setSeguimientos(dataSeg);
    setCotizaciones(dataCot);
   // setClientes(dataClientes);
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
  const agregarContacto = (clienteId) => {

  const nuevoContacto = {

    nombre: "Nuevo Contacto",

    cargo: "Compras",

    celular: "3000000000",

    email: "nuevo@cliente.com"
    

  };

  const nuevosClientes = clientes.map((c) => {

    if (c.id === clienteId) {

      return {

        ...c,

        contactos: [

          ...c.contactos,

          nuevoContacto

          
        ]

      };

    }

    return c;

  });

  setClientes(nuevosClientes);

  localStorage.setItem(
    "clientes-prod",
    JSON.stringify(nuevosClientes)
    );
};
  return (
  <>
      <h3>Clientes</h3>

      <Button
        style={{ marginBottom: "15px" }}
        onClick={() => setShowModalCliente(true)}
      >

        ➕ Nuevo Prospecto

      </Button>
        {clientes.map((cliente) => {

        const estado = getEstadoCliente(cliente.id);

        return (

        <div
          key={cliente.id}
          className={`cliente-card cliente-${estado}`}
        >

          <h5>{cliente.nombreComercial}</h5>
          
          {cliente.contactos.length === 0 && (    
          <div>
              Sin contactos registrados
          </div>

          )}
            {cliente.contactos.map((contacto, i) => (
              <div key={i}>
                {contacto.nombre} - {contacto.cargo}

              </div>

          ))}
          <Button
              size="sm"
              style={{ marginTop: "10px" }}
              onClick={() => agregarContacto(cliente.id)}
          >

          ➕ Agregar contacto

          </Button>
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

  <Modal
      show={showModalCliente}
      onHide={() => setShowModalCliente(false)}
    >

      <Modal.Header closeButton>

        <Modal.Title>
          Nuevo Prospecto
        </Modal.Title>

      </Modal.Header>

      <Modal.Body>

      <Form>

        <Form.Group className="mb-3">
            
            <Form.Label>
              Nit o C.C.
            </Form.Label>

            <Form.Control
              type="text"
              name="nit"
              value={formCliente.nit}
              onChange={handleChangeCliente}
              placeholder="Ingrese nit o cedula"
            />

        </Form.Group>

        <Form.Group className="mb-3">

            <Form.Label>
              Nombre o Razón Social
            </Form.Label>

            <Form.Control
              type="text"
              name="nombre"
              placeholder="Ingrese nombre"
              value={formCliente.nombre}
              onChange={handleChangeCliente}
              placeholder="Ingrese nombre"
            />

        </Form.Group>

        <Form.Group className="mb-3">

            <Form.Label>
              Nombre Comercial
            </Form.Label>

            <Form.Control
              type="text"
              name="nombreComercial"
              value={formCliente.nombreComercial}
              onChange={handleChangeCliente}
              placeholder="Ingrese nombre comercial"

            />

        </Form.Group>

          <Form.Group className="mb-3">
            
            <Form.Label>
              Telefono
            </Form.Label>
            
            <Form.Control
              type="tel"
              name="telefono"
              value={formCliente.telefono}
              onChange={handleChangeCliente}
              placeholder="Ingrese telefono"
            
            />

          </Form.Group>

        <Form.Group className="mb-3">
            
            <Form.Label>
              Correo Electrónico 
            </Form.Label>
            
            <Form.Control
              type="e-mail"
              name="email"
              value={formCliente.email}
              onChange={handleChangeCliente}
              placeholder="Ingrese correo electronico"
            
            />

        </Form.Group>

        <Form.Group className="mb-3">
            
            <Form.Label>
              Ciudad
            </Form.Label>

            <Form.Control
              type="text"
              name="ciudad"
              value={formCliente.ciudad}
              onChange={handleChangeCliente}
              placeholder="Ingrese ciudad"
            />

        </Form.Group>

        <Form.Group className="mb-3">
            <Form.Control
              as="textarea"
              rows={3}
              name="observacion"
              value={formCliente.observacion}
              onChange={handleChangeCliente}
              placeholder="Ingrese observaciones"
              style={{
                resize: "none",
                overflowY: "scroll"
              }}
              
            />
        </Form.Group>    
         

      </Form>

      </Modal.Body>

      <Modal.Footer>

        <Button
        onClick={guardarProspecto}
      >

        Guardar

      </Button>      

        <Button
          variant="secondary"
          onClick={() => setShowModalCliente(false)}
        >

          Cerrar

        </Button>

      </Modal.Footer>

    </Modal>
  


  </>
);
};

export default Clientes;
