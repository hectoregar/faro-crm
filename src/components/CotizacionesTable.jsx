import { useNavigate } from "react-router-dom";
import "../styles/CotizacionesTable.css";
import React, { useEffect, useState } from "react";
import {Table, Button, Modal, Form } from "react-bootstrap";
import SeguimientoModal from "./SeguimientoModal";
import { useParams } from "react-router-dom";
import HistorialModal from "./HistorialModal";



const CotizacionesTable = () => {
  
  const navigate = useNavigate();
  const { clienteId } = useParams(); 
  console.log("Cliente actual:", clienteId);
  console.error("🔴 RENDER COMPONENTE");
  const [cotizaciones, setCotizaciones] = useState([]);
  console.error("🟢 ESTADO:", cotizaciones);
  const [seguimientos, setSeguimientos] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [cotizacionSeleccionada, setCotizacionSeleccionada] = useState(null);
  const [verAbiertas, setVerAbiertas] = useState(false);
  const [showHistorial, setShowHistorial] = useState(false);
  const [historialSeleccionado, setHistorialSeleccionado] = useState([]);
  const [showSeguimientoGeneral,setShowSeguimientoGeneral] = useState(false);
 
  const [showModalContacto,
  setShowModalContacto] =
  useState(false);

  const [nuevoContacto,
  setNuevoContacto] =
  useState({
    nombre: "",
    cargo: "",
    celular: "",
    email: ""
  });

  const [indiceContacto,
  setIndiceContacto] =
  useState(null);

  const clientes =
  JSON.parse(
    localStorage.getItem("clientes-prod")
  ) || [];

  

const clienteActual = clientes.find(c => c.id === clienteId);

const clienteGeneral = {

  clienteId: clienteActual?.id,

  numeroCotizacion: "GENERAL"

};
const totalCotizaciones = cotizaciones.length;

const abiertas = cotizaciones.filter(
  c =>
    c.estado !== "Ganada" &&
    c.estado !== "Perdida"
).length;

const ganadas = cotizaciones.filter(
  c => c.estado === "Ganada"
).length;

const perdidas = cotizaciones.filter(
  c => c.estado === "Perdida"
).length;

const efectividad =
  totalCotizaciones > 0
    ? (
        (ganadas / totalCotizaciones) * 100
      ).toFixed(1)
    : 0;
    
console.log(clientes);

console.log(clienteId);

console.log("CLIENTE COMPLETO");
console.log(clienteActual);

console.log("CONTACTOS");
console.log(clienteActual?.contactos);

//console.log(clienteActual);

  
  useEffect(() => {
    console.error("⚡ useEffect");
    const dataCot = JSON.parse(localStorage.getItem("cotizaciones-prod")) || [];
    console.log("📦 DATOS localStorage:", dataCot);
    const dataSeg = JSON.parse(localStorage.getItem("seguimientos-prod")) || [];
    const filtradas = dataCot.filter(c => c.clienteId === clienteId);
    
          
          setCotizaciones(filtradas);;
          setSeguimientos(dataSeg);
      }, [clienteId]);

  console.log("Cliente actual:", clienteId);

  const getUltimoSeguimiento = (numero) => {

  const lista = seguimientos
    .filter(
      (s) => s.numeroCotizacion === numero
    )
    .sort(
      (a, b) =>
        new Date(b.fecha) -
        new Date(a.fecha)
    );

     return lista.length > 0
    ? lista[0].comentario
    : "-";
  };
  
  const getProximaGestion = (numero) => {

  const lista = seguimientos.filter(
    (s) => s.numeroCotizacion === numero
  );

  if (lista.length === 0)
    return "-";

  const ultimo =
    lista.sort(
      (a, b) =>
        new Date(b.fecha) -
        new Date(a.fecha)
    )[0];

  return ultimo.proximaGestion || "-";

  };

  const getSemaforo = (cotizacion) => {
  if (cotizacion.estado === "Ganada") {
    return "🔵";
  }

  if (cotizacion.estado === "Perdida") {
    return "⚫";
  }

  const lista = seguimientos.filter(
    (s) =>
      String(s.numeroCotizacion) ===
      String(cotizacion.numeroCotizacion)
  );

  if (lista.length === 0) {
    return "🟠";
  }

  const ultimo = lista.sort(
    (a, b) => new Date(b.fecha) - new Date(a.fecha)
  )[0];

  if (!ultimo.proximaGestion) {
    return "🟠";
  }

  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);

  const proxima = new Date(
    `${ultimo.proximaGestion}T00:00:00`
  );
  proxima.setHours(0, 0, 0, 0);

  if (proxima < hoy) {
    return "🔴";
  }

  if (proxima.getTime() === hoy.getTime()) {
    return "🟡";
  }

  return "🟢";
};
 
  let cotizacionesFiltradas = cotizaciones.filter(
  c => c.clienteId === clienteId
  );
 
if (verAbiertas) {
  cotizacionesFiltradas = cotizacionesFiltradas.filter(
    c => c.estado !== "Ganada" && c.estado !== "Perdida"
  );
}
  const getSeguimientos = (numero) => {
    return seguimientos
      .filter((s) => s.numeroCotizacion === numero)
      .sort((a, b) => new Date(b.fecha) - new Date(a.fecha)); // 🔥 orden DESC
    };
  
  const handleAbrirModal = (cot) => {
    console.log("CLICK botón");
    setCotizacionSeleccionada(cot);
    setShowModal(true);
  };

  const handleAbrirHistorial = (
  numeroCotizacion
) => {

  let historial = [];

  if (
    numeroCotizacion === "GENERAL"
  ) {

    historial =
      seguimientos.filter(
        s =>
          s.numeroCotizacion ===
            "GENERAL" &&
          s.clienteId ===
            clienteActual.id
      );

  } else {

    historial =
      seguimientos.filter(
        s =>
          s.numeroCotizacion ===
            numeroCotizacion
      );

  }

  setHistorialSeleccionado(
    historial
  );

  setShowHistorial(true);

};



const guardarContacto = () => {

  const clientesActualizados =
    clientes.map(cliente => {

      if (
        cliente.id === clienteActual.id
      ) {

        const contactosActualizados =
          [...(cliente.contactos || [])];

        if (
          indiceContacto !== null
        ) {

          contactosActualizados[
            indiceContacto
          ] = nuevoContacto;

        } else {

          contactosActualizados.push(
            nuevoContacto
          );

        }

        return {

          ...cliente,

          contactos:
            contactosActualizados

        };

      }

      return cliente;

    });

  localStorage.setItem(
    "clientes-prod",
    JSON.stringify(
      clientesActualizados
    )
  );

  setIndiceContacto(null);

  setNuevoContacto({
    nombre: "",
    cargo: "",
    celular: "",
    email: ""
  });

  setShowModalContacto(false);

  window.location.reload();

};
  const editarContacto = (index) => {

    setIndiceContacto(index);

    setNuevoContacto(
      clienteActual.contactos[index]
    );

    setShowModalContacto(true);

  };

  const eliminarContacto = (indexEliminar) => {

      const confirmar = window.confirm(
    "¿Desea eliminar este contacto?"
  );

  if (!confirmar) return;
    const clientesActualizados =
      clientes.map(cliente => {

        if (cliente.id === clienteActual.id) {

          return {
            ...cliente,

            contactos:
              cliente.contactos.filter(
                (_, index) =>
                  index !== indexEliminar
              )
          };
        }

        return cliente;
      });

  localStorage.setItem(
    "clientes-prod",
    JSON.stringify(
      clientesActualizados
    )
  );

  window.location.reload();
};

  const guardarSeguimiento = (nuevo) => {
  // 🔥 Leer SIEMPRE lo actual
  const actuales = JSON.parse(localStorage.getItem("seguimientos-prod")) || [];

  const nuevosSeguimientos = [...actuales, nuevo, ];

  // 🔄 actualizar cotizaciones
  const dataCot = JSON.parse(localStorage.getItem("cotizaciones-prod")) || [];

  const nuevasCotizaciones = dataCot.map((c) => {
    if (c.numeroCotizacion === nuevo.numeroCotizacion) {
      return {
        ...c,
        estado: nuevo.estadoNuevo,
      };
    }
    return c;
  });

  
  

  // 💾 guardar
  localStorage.setItem(
    "seguimientos-prod",
    JSON.stringify(nuevosSeguimientos)
  );

  localStorage.setItem(
    "cotizaciones-prod",
    JSON.stringify(nuevasCotizaciones)
  );

  // 🔄 refrescar estado en React
  setSeguimientos(nuevosSeguimientos);

  const filtradas = nuevasCotizaciones.filter(c => c.clienteId === clienteId);
  setCotizaciones(filtradas);

  setShowModal(false);
};

  return (

    <>
      <Button variant="secondary" onClick={() => navigate("/clientes")}>
       ← Volver a clientes
      </Button>
      <div style={{ borderBottom: "1px solid #ccc", marginBottom: "15px" }}>
      <Button
        variant="info"
        onClick={() => setVerAbiertas(!verAbiertas)}
        style={{ marginLeft: "10px" }}
      >
        {verAbiertas ? "Ver todas" : "Ver solo abiertas"}
      </Button>
  
        
        <h4>Cliente: {clienteActual?.nombre}</h4>
        <p><strong>NIT:</strong> {clienteActual?.nit}</p>
        <p><strong>Teléfono:</strong> {clienteActual?.telefono}</p>
      </div>
      
     <div className="botones-principales">
  <div>
    📄 <strong>Total:</strong> {totalCotizaciones}
  </div>

  <div>
    🟡 <strong>Abiertas:</strong> {abiertas}
  </div>

  <div>
    🟢 <strong>Exitosas:</strong> {ganadas}
  </div>

  <div>
    🔴 <strong>Perdidas:</strong> {perdidas}
  </div>

</div> 



      <p>

        <strong>
          Cultivo:
        </strong>

        {clienteActual?.cultivo}

      </p>

      <hr />
  
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "10px"
        }}
      >
        <div className="contactos-header">
        <h5>Contactos</h5>

        <Button
          className="boton-contacto"
          variant="primary"
          size="sm"
          onClick={() =>
            setShowModalContacto(true)
          }
        >
          + Contacto
        </Button>
      </div>
      </div>
      <div className="contactos-container">
      {
        
        clienteActual?.contactos &&
        clienteActual.contactos.length > 0 ? (

          
          clienteActual.contactos.map(
            (contacto, index) => (

              <div
              key={index}
              className="contacto-card"
            >
              <div>
              👤 <strong>{contacto.nombre}</strong>
            </div>

            <div>
              💼 {contacto.cargo}
            </div>

            <div>
              📱 {contacto.celular}
            </div>

            <div>
              ✉ {contacto.email}
            </div>

             <div className="acciones-contacto">

              <Button
                className="btn-contacto-editar"
                size="sm"
                variant="outline-secondary"
                onClick={() =>
                  editarContacto(index)
                }
              >
                ✏ Editar
              </Button>

              <Button
                className="btn-contacto-eliminar"
                size="sm"
                variant="outline-danger"
                onClick={() =>
                  eliminarContacto(index)
                }
              >
                🗑 Eliminar
              </Button>

            </div> 
          </div>

            )
          )
          

        ) : (

          <p>
            No hay contactos registrados
          </p>

        )
      }

      </div>

      <Button
      className="boton-seguimiento-general"
      variant="success"
      onClick={() =>
        setShowSeguimientoGeneral(true)
      }
    >
      📞 Seguimiento General
    </Button>


      <h4 className="titulo-seccion">Cotizaciones</h4>

      <Table striped bordered hover>
        <thead>
          <tr>
          <th>Número</th>
            <th>Fecha</th>
            <th>Valor</th>
            <th>Estado</th>
            <th>Último Seguimiento</th>
            <th>Próxima Gestión</th>
            <th>Semáforo</th>
            <th>Acciones</th>
          </tr>
        </thead>
    <tbody>

      {cotizacionesFiltradas.length === 0 ? (

        <tr>

          <td
            colSpan="8"
            style={{
              textAlign: "center",
              padding: "20px"
            }}
          >

            No existen cotizaciones para este cliente.

            <br />

            <Button
              variant="dark"
              style={{ marginTop: "10px" }}
              onClick={() =>
                handleAbrirHistorial("GENERAL")
              }
            >

              📜 Historial General

            </Button>

          </td>

        </tr>

      ) : (

      cotizacionesFiltradas.map((cot) => (

            <tr key={cot.numeroCotizacion}>

              <td>{cot.numeroCotizacion}</td>

              <td>{cot.fecha}</td>

              <td>{cot.valor}</td>

              <td>{cot.estado}</td>

              <td>
                {getUltimoSeguimiento(
                  cot.numeroCotizacion
                ).substring(0, 250)}
              </td>

              <td>
                {getProximaGestion(
                  cot.numeroCotizacion
                )}
              </td>

              <td>
                {getSemaforo(cot)}
              </td>

              <td>

                <div
                  style={{
                    display: "flex",
                    gap: "5px"
                  }}
                >

                  <Button
                    onClick={() =>
                      handleAbrirModal(cot)
                    }
                  >
                    ➕ Seguimiento
                  </Button>

                  <Button
                    variant="dark"
                    style={{
                      marginLeft: "5px",
                      whiteSpace: "nowrap"
                    }}
                    onClick={() =>
                      handleAbrirHistorial(
                        cot.numeroCotizacion
                      )
                    }
                  >
                    📜 Historial
                  </Button>

                </div>

              </td>

            </tr>

          ))

        )}


    </tbody>
      </Table>

      {showModal && (
        <SeguimientoModal
          show={showModal}
          handleClose={() => setShowModal(false)}
          cotizacion={cotizacionSeleccionada}
          onSave={guardarSeguimiento}
        />
      )}

      {showHistorial && (
        <HistorialModal
          show={showHistorial}
          handleClose={() => setShowHistorial(false)}
          seguimientos={historialSeleccionado}
        />
      )}

      {showSeguimientoGeneral && (

    <SeguimientoModal

      show={showSeguimientoGeneral}

      handleClose={() =>
        setShowSeguimientoGeneral(false)
      }

      cotizacion={clienteGeneral}

      onSave={guardarSeguimiento}

    />

      )}
    

  <Modal
  show={showModalContacto}
  onHide={() =>
    setShowModalContacto(false)
  }
>
  <Modal.Header closeButton>
    <Modal.Title>
      Nuevo Contacto
    </Modal.Title>
  </Modal.Header>

  <Modal.Body>

    <Form.Group className="mb-2">
      <Form.Label>
        Nombre
      </Form.Label>

      <Form.Control
        value={nuevoContacto.nombre}
        onChange={(e) =>
          setNuevoContacto({
            ...nuevoContacto,
            nombre: e.target.value
          })
        }
      />
    </Form.Group>

    <Form.Group className="mb-2">
      <Form.Label>
        Cargo
      </Form.Label>

      <Form.Control
        value={nuevoContacto.cargo}
        onChange={(e) =>
          setNuevoContacto({
            ...nuevoContacto,
            cargo: e.target.value
          })
        }
      />
    </Form.Group>

    <Form.Group className="mb-2">
      <Form.Label>
        Celular
      </Form.Label>

      <Form.Control
        value={nuevoContacto.celular}
        onChange={(e) =>
          setNuevoContacto({
            ...nuevoContacto,
            celular: e.target.value
          })
        }
      />
    </Form.Group>

    <Form.Group>
      <Form.Label>
        Email
      </Form.Label>

      <Form.Control
        value={nuevoContacto.email}
        onChange={(e) =>
          setNuevoContacto({
            ...nuevoContacto,
            email: e.target.value
          })
        }
      />
    </Form.Group>

  </Modal.Body>

  <Modal.Footer>

    <Button
      variant="secondary"
      onClick={() =>
        setShowModalContacto(false)
      }
    >
      Cancelar
    </Button>

    <Button
      variant="success"
      onClick={guardarContacto}
    >
      {
    indiceContacto !== null
      ? "Actualizar"
      : "Guardar"
  }
    </Button>

  </Modal.Footer>

</Modal>

</>
  );

};



export default CotizacionesTable;