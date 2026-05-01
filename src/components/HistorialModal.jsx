import React from "react";
import { Modal, Button } from "react-bootstrap";

// props: abrete, cierrate aquí está el historial. CotizacionesTable le dice a Historial
const HistorialModal = ({
  show,
  handleClose,
  seguimientos
}) => {

  // ...seguimientos: trabajar sobre copia y a,b son elementos del array para ordenar reciente 1ro Sort modifica array
  const ordenados = [...seguimientos].sort(
    (a, b) => new Date(b.fecha) - new Date(a.fecha)
  );

  const numeroCotizacion = seguimientos.length > 0 ? seguimientos[0].numeroCotizacion : "";

    // Aquí React empieza a construir interfaz visual. Todo lo que está dentro:
  //👉 se renderiza en pantalla. // abrir modal si:show === true y cierra onHiden
  return (
    <Modal show={show} onHide={handleClose}> 
    

    <Modal.Header closeButton>
      <Modal.Title>
        Historial de Seguimientos
        <br />
        <small>
          Cotización #{numeroCotizacion}
        </small>
      </Modal.Title>
    </Modal.Header>

      <Modal.Body>
        {ordenados.length === 0 ? (
          <p>Sin seguimientos</p>
        ) : (
          ordenados.map((s, i) => (
            <div
              key={i}
              style={{
                borderBottom: "1px solid #ddd",
                marginBottom: "10px",
                paddingBottom: "10px"
              }}
            >
              <div
                style={{
                  fontSize: "12px",
                  color: "#666"
                }}
              >
                {new Date(s.fecha).toLocaleString()}
              </div>

              <div>
                <strong>Estado:</strong>{" "}
                {s.estadoNuevo}
              </div>

              <div>
                <strong>Comentario:</strong>{" "}
                {s.comentario}
              </div>

              <div>
                <strong>Próxima gestión:</strong>{" "}
                {s.proximaGestion || "No definida"}
              </div>

              {s.motivoPerdidaNombre ? (
                <div>
                  <strong>Motivo de pérdida:</strong>{" "}
                  {s.motivoPerdidaNombre}
                </div>
              ) : null}

              {s.fechaAutomaticaRecontacto === true ? (
                <div
                  style={{
                    fontSize: "12px",
                    color: "#666",
                    marginTop: "4px"
                  }}
                >
                  Próxima gestión asignada automáticamente por el CRM.
                </div>
              ) : null}
            </div>
          ))
        )}
      </Modal.Body>

      <Modal.Footer>

        <Button
          variant="secondary"
          onClick={handleClose}
        >
          Cerrar
        </Button>

      </Modal.Footer>

    </Modal>
  );
};

export default HistorialModal;