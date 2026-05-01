import { useEffect, useState } from "react";
import { Button, Col, Form, Modal, Row } from "react-bootstrap";
import { CARGOS } from "../../../catalogos/cargos";

const formularioInicial = {
  nombre: "",
  cedula: "",
  usuario: "",
  correo: "",
  cargo: "",
  rol: "VENDEDOR",
  estado: "ACTIVO",
  password: "",
  confirmPassword: ""
};

function UsuarioFormModal({ show, onHide, usuario = null, modo = "crear", onGuardar }) {
  const [formData, setFormData] = useState(formularioInicial);

  useEffect(() => {
    if (show) {
      setFormData(
        usuario
          ? {
              nombre: usuario.nombre || "",
              cedula: usuario.cedula || "",
              usuario: usuario.usuario || "",
              correo: usuario.correo || usuario.email || "",
              cargo: usuario.cargo || "",
              rol: usuario.rol || usuario.perfil || "VENDEDOR",
              estado: usuario.estado || "ACTIVO",
              password: "",
              confirmPassword: ""
            }
          : formularioInicial
      );
    }
  }, [show, usuario]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((actual) => ({
      ...actual,
      [name]: value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    // Validar contraseñas solo si se proporcionan
    if (formData.password || formData.confirmPassword) {
        if (formData.password !== formData.confirmPassword) {
            alert("Las contraseñas no coinciden.");
            return;
        }
    }

    const { confirmPassword, ...datos } = formData;

    // En modo edición, excluir contraseña si está vacía
    if (modo === "editar" && !datos.password) {
        const { password, ...datosFinales } = datos;
        onGuardar?.({
            ...usuario,
            ...datosFinales
        });
    } else {
        onGuardar?.({
            ...usuario,
            ...datos
        });
    }
};

  return (
    <Modal show={show} onHide={onHide} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>{modo === "editar" ? "Editar usuario" : "Registrar usuario"}</Modal.Title>
      </Modal.Header>

      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          <Row className="g-3">
            <Col md={6}>
              <Form.Group>
                <Form.Label>Nombre completo</Form.Label>
                <Form.Control
                  required
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  placeholder="Ej. Carlos Pérez"
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group>
                <Form.Label>Cédula</Form.Label>
                <Form.Control
                  required
                  name="cedula"
                  value={formData.cedula}
                  onChange={handleChange}
                  placeholder="Ej. 1234567890"
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group>
                <Form.Label>Usuario</Form.Label>
                <Form.Control
                  required
                  name="usuario"
                  value={formData.usuario}
                  onChange={handleChange}
                  placeholder="Ej. cperez"
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group>
                <Form.Label>Correo</Form.Label>
                <Form.Control
                required
                  type="email"
                  name="correo"
                  value={formData.correo}
                  onChange={handleChange}
                  placeholder="correo@empresa.com"
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group>
                <Form.Label>Cargo</Form.Label>
                <Form.Select
                required
                  name="cargo"
                  value={formData.cargo}
                  onChange={handleChange}
                >
                  {CARGOS.map((cargo) => (
                    <option key={cargo} value={cargo === "Seleccione un cargo..." ? "" : cargo}>
                      {cargo}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group>
                <Form.Label>Rol</Form.Label>
                <Form.Select
                  name="rol"
                  value={formData.rol}
                  onChange={handleChange}
                >
                  <option value="VENDEDOR">VENDEDOR</option>
                  <option value="ADMIN">ADMIN</option>
                </Form.Select>
              </Form.Group>
            </Col>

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

            <Col md={6}>
              <Form.Group>
                <Form.Label>
                  Contraseña {modo === "editar" && <span className="text-muted">(déjalo en blanco para no cambiar)</span>}
                </Form.Label>
                <Form.Control
                  required={modo === "crear"}
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group>
                <Form.Label>Confirmar contraseña</Form.Label>
                <Form.Control
                  required={modo === "crear"}
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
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

export default UsuarioFormModal;
