import React, { useState, useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { obtenerEstadosCotizacion } from "./administracion/parametros/estadosCotizacion/estadosCotizacionService";
import { obtenerMotivosPerdida } from "./administracion/parametros/motivosPerdida/motivosPerdidaService";
import { obtenerReglasComerciales } from "./administracion/parametros/reglasComerciales/reglasComercialesService";
import Holidays from "date-holidays";

const festivosColombia = new Holidays("CO");
const SeguimientoModal = ({ show, handleClose, cotizacion, cliente, onSave }) => {
  const [comentario, setComentario] = useState("");
  const [estado, setEstado] = useState("Pendiente");
  const [proximaGestion, setProximaGestion] = useState("");
  const [motivoPerdidaId, setMotivoPerdidaId] = useState("");
  const [motivoPerdidaNombre, setMotivoPerdidaNombre] = useState("");
  const [intentoGuardar, setIntentoGuardar] = useState(false);
  
  const [estados, setEstados] = useState([]);
  const [motivos, setMotivos] = useState([]);
  const [reglasComerciales, setReglasComerciales] = useState(null);

  // Mapeo: nombre del catálogo → valor técnico (BD)
  const CATALOGO_A_TECNICO = {
    "PENDIENTE": "Pendiente",
    "EN NEGOCIACIÓN": "En negociación",
    "GANADA": "Ganada",
    "PERDIDA": "Perdida"
  };

  // Mapeo: nombre del catálogo → display (UI), solo para especiales
  const CATALOGO_DISPLAY_MAP = {
    "GANADA": "EXITOSA"
  };

  // Cargar catálogos al abrir el modal
  useEffect(() => {
    if (show) {
      // Cargar estados activos del catálogo
      const estadosData = obtenerEstadosCotizacion();
      const estadosActivos = estadosData.filter(e => e.estado === "ACTIVO");
      setEstados(estadosActivos);

      // Cargar motivos activos
      const motivosData = obtenerMotivosPerdida().filter(m => m.estado === "ACTIVO");
      setMotivos(motivosData);

      // Cargar reglas comerciales
      const reglasRes = obtenerReglasComerciales();
      if (reglasRes.ok && reglasRes.datos) {
        setReglasComerciales(reglasRes.datos);
      }

      // Limpiar intentoGuardar al abrir
      setIntentoGuardar(false);
    }
  }, [show]);

  // Calcular fecha automática de próxima gestión
  const calcularProximaGestionAutomatica = () => {

    if (!reglasComerciales) return "";

    const diasRecontacto =
      reglasComerciales.diasRecontactoPerdida || 15;

    const fecha = new Date();

    fecha.setDate(
      fecha.getDate() + diasRecontacto
    );

    // Buscar el siguiente día hábil
    while (
    fecha.getDay() === 0 ||
    festivosColombia.isHoliday(fecha)
  ) {
    fecha.setDate(
      fecha.getDate() + 1
    );
  }

    const año = fecha.getFullYear();

    const mes = String(
      fecha.getMonth() + 1
    ).padStart(2, "0");

    const dia = String(
      fecha.getDate()
    ).padStart(2, "0");

    return `${año}-${mes}-${dia}`;

  };

  // Manejar cambio de estado
  const handleEstadoChange = (e) => {
    const nuevoEstadoTecnico = e.target.value;
    setEstado(nuevoEstadoTecnico);
    
    // Si cambia DESDE "Perdida" a otro estado, limpiar motivo
    if (estado === "Perdida" && nuevoEstadoTecnico !== "Perdida") {
      setMotivoPerdidaId("");
      setMotivoPerdidaNombre("");
      setIntentoGuardar(false);
    }
  };

  // Manejar cambio de motivo
  const handleMotivoPerdidaChange = (e) => {
    const idSeleccionado = e.target.value;
    setMotivoPerdidaId(idSeleccionado);
    
    if (idSeleccionado) {
      const motivoSeleccionado = motivos.find(m => m.id === idSeleccionado);
      setMotivoPerdidaNombre(motivoSeleccionado?.nombre || "");
      setIntentoGuardar(false);
    } else {
      setMotivoPerdidaNombre("");
    }
  };

  const handleGuardar = () => {
    if (!comentario) {
      alert("Debe ingresar comentario");
      //console.log("Seguimiento que se va a guardar:", nuevoSeguimiento);
      setIntentoGuardar(true);
      return;
    }

    // Validación: si estado es "Perdida", motivo es obligatorio
    if (estado === "Perdida" && !motivoPerdidaId) {
      setIntentoGuardar(true);
      return;
    }

    // Determinar próxima gestión
    let proximaGestionFinal = proximaGestion;
    let fechaAutomaticaRecontacto = false;

    if (estado === "Perdida" && !proximaGestion) {
      // Calcular automáticamente
      proximaGestionFinal = calcularProximaGestionAutomatica();
      fechaAutomaticaRecontacto = true;
    }

    // Construir objeto de seguimiento
    const nuevoSeguimiento = {
      numeroCotizacion: cotizacion?.numeroCotizacion || null,
      clienteId: cotizacion?.clienteId || cliente?.id,
      comentario,
      estadoNuevo: estado,
      proximaGestion: proximaGestionFinal,
      fecha: new Date().toISOString()
    };

    // Agregar campos de motivo solo si estado es "Perdida"
    if (estado === "Perdida") {
    nuevoSeguimiento.motivoPerdidaId = motivoPerdidaId;
    nuevoSeguimiento.motivoPerdidaNombre = motivoPerdidaNombre;
    nuevoSeguimiento.fechaAutomaticaRecontacto = fechaAutomaticaRecontacto;
  }
 
    
    onSave(nuevoSeguimiento);

    // Limpiar formulario
    setComentario("");
    setEstado("Pendiente");
    setProximaGestion("");
    setMotivoPerdidaId("");
    setMotivoPerdidaNombre("");
    setIntentoGuardar(false);
  };

  const handleProximaGestionChange = (e) => {

    const fechaSeleccionada = e.target.value;

    if (!fechaSeleccionada) {
      setProximaGestion("");
      return;
    }

    const fecha = new Date(
      `${fechaSeleccionada}T00:00:00`
    );

    const esDomingo =
      fecha.getDay() === 0;

    const esFestivo =
      festivosColombia.isHoliday(fecha);

    if (esDomingo || esFestivo) {

      alert(
        "La fecha seleccionada no es hábil. Seleccione otra fecha."
      );

      setProximaGestion("");

      return;
    }

    setProximaGestion(fechaSeleccionada);

  };


  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Agregar Seguimiento</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <p>

        <strong>

          {cotizacion
            ? cotizacion.numeroCotizacion
            : cliente?.nombreComercial}

        </strong>

      </p>

        <Form.Group>
          <Form.Label>Comentario</Form.Label>
          <Form.Control
            as="textarea"
            value={comentario}
            onChange={(e) => setComentario(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mt-3">
          <Form.Label>Estado</Form.Label>
          <Form.Select
            value={estado}
            onChange={handleEstadoChange}
          >
            {estados.map((estadoCatalogo) => (
              <option
                key={estadoCatalogo.id}
                value={CATALOGO_A_TECNICO[estadoCatalogo.nombre] || estadoCatalogo.nombre}
              >
                {CATALOGO_DISPLAY_MAP[estadoCatalogo.nombre] || estadoCatalogo.nombre}
              </option>
            ))}
          </Form.Select>
        </Form.Group>

        {estado === "Perdida" && (
          <Form.Group className="mt-3">
            <Form.Label>
              Motivo de pérdida <span style={{ color: "red" }}>*</span>
            </Form.Label>
            <Form.Select
              value={motivoPerdidaId}
              onChange={handleMotivoPerdidaChange}
              isInvalid={intentoGuardar && !motivoPerdidaId}
            >
              <option value="">-- Selecciona un motivo --</option>
              {motivos.map((motivo) => (
                <option key={motivo.id} value={motivo.id}>
                  {motivo.nombre}
                </option>
              ))}
            </Form.Select>
            {intentoGuardar && !motivoPerdidaId && (
              <Form.Control.Feedback type="invalid" style={{ display: "block" }}>
                Debe seleccionar un motivo
              </Form.Control.Feedback>
            )}
          </Form.Group>
        )}

        <Form.Group className="mt-3">
          <Form.Label>Próxima gestión {estado !== "Perdida" && "(opcional)"}</Form.Label>

          <Form.Control
            type="date"
            value={proximaGestion}
            onChange={handleProximaGestionChange}
          />
          {estado === "Perdida" && !proximaGestion && (
            <Form.Text className="text-muted">
              Se asignará automáticamente una fecha basada en reglas comerciales
            </Form.Text>
          )}
        </Form.Group>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Cancelar
        </Button>
        <Button variant="success" onClick={handleGuardar}>
          Guardar
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default SeguimientoModal;