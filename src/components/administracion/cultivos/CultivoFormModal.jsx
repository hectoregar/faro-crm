import { useEffect, useState } from "react";
import { Button, Col, Form, Modal, Row } from "react-bootstrap";

const formularioInicial = {
  nombre: ""
};

function CultivoFormModal({ show, onHide, cultivo = null, modo = "crear", onGuardar }) {
  const [formData, setFormData] = useState(formularioInicial);

  useEffect(() => {
    if (show) {
      setFormData(
        cultivo
          ? {
              nombre: cultivo.nombre || ""
            }
          : formularioInicial
      );
    }
  }, [show, cultivo]);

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
      ...cultivo,
      ...formData,
      nombre: formData.nombre.trim()
    };

    onGuardar?.(datos);
  };

  return (
    <Modal show={show} onHide={onHide} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>{modo === "editar" ? "Editar cultivo" : "Registrar cultivo"}</Modal.Title>
      </Modal.Header>

      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          <Row className="g-3">
            <Col md={12}>
              <Form.Group>
                <Form.Label>Nombre</Form.Label>
                <Form.Control
                  required
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  placeholder="Ej. Maíz"
                />
              </Form.Group>
            </Col>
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

export default CultivoFormModal;
