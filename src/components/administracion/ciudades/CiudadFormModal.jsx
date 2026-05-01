import { useEffect, useState } from "react";
import { Button, Col, Form, Modal, Row } from "react-bootstrap";

const formularioInicial = {
  codigoERP: "",
  nombre: "",
  estado: "ACTIVO"
};

function CiudadFormModal({ show, onHide, ciudad = null, modo = "crear", onGuardar }) {
  const [formData, setFormData] = useState(formularioInicial);

  useEffect(() => {
    if (show) {
      setFormData(
        ciudad
          ? {
              codigoERP: ciudad.codigoERP || "",
              nombre: ciudad.nombre || "",
              estado: ciudad.estado || "ACTIVO"
            }
          : formularioInicial
      );
    }
  }, [show, ciudad]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((actual) => ({
      ...actual,
      [name]: value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const datos = {
      ...ciudad,
      ...formData,
      codigoERP: formData.codigoERP.trim(),
      nombre: formData.nombre.trim()
    };

    onGuardar?.(datos);
  };

  return (
    <Modal show={show} onHide={onHide} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>{modo === "editar" ? "Editar ciudad" : "Registrar ciudad"}</Modal.Title>
      </Modal.Header>

      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          <Row className="g-3">
            <Col md={6}>
              <Form.Group>
                <Form.Label>Código ERP</Form.Label>
                <Form.Control
                  required
                  name="codigoERP"
                  value={formData.codigoERP}
                  onChange={handleChange}
                  placeholder="Ej. BOG001"
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group>
                <Form.Label>Nombre</Form.Label>
                <Form.Control
                  required
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  placeholder="Ej. Bogotá"
                />
              </Form.Group>
            </Col>

            {modo === "editar" && (
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Estado</Form.Label>
                  <Form.Select
                    name="estado"
                    value={formData.estado}
                    onChange={handleChange}
                  >
                    <option value="ACTIVO">Activo</option>
                    <option value="INACTIVO">Inactivo</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            )}
          </Row>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={onHide} type="button">
            Cancelar
          </Button>
          <Button variant="primary" type="submit">
            {modo === "editar" ? "Actualizar" : "Guardar"}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}

export default CiudadFormModal;
