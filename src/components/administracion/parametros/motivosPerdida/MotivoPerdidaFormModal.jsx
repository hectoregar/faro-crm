import { useEffect, useState } from "react";
import { Button, Form, Modal } from "react-bootstrap";

const formularioInicial = {
    nombre: ""
};

function MotivoPerdidaFormModal({ show, onHide, motivo = null, modo = "crear", onGuardar }) {
    const [formData, setFormData] = useState(formularioInicial);

    useEffect(() => {
        if (show) {
            setFormData(
                motivo
                    ? { nombre: motivo.nombre || "" }
                    : formularioInicial
            );
        }
    }, [show, motivo]);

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
            ...motivo,
            ...formData,
            nombre: formData.nombre.trim()
        };

        onGuardar?.(datos);
    };

    return (
        <Modal show={show} onHide={onHide} size="lg">
            <Modal.Header closeButton>
                <Modal.Title>{modo === "editar" ? "Editar motivo de pérdida" : "Registrar motivo de pérdida"}</Modal.Title>
            </Modal.Header>

            <Form onSubmit={handleSubmit}>
                <Modal.Body>
                    <Form.Group>
                        <Form.Label>Nombre</Form.Label>
                        <Form.Control
                            required
                            name="nombre"
                            value={formData.nombre}
                            onChange={handleChange}
                            placeholder="Ej. PRECIO"
                        />
                    </Form.Group>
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

export default MotivoPerdidaFormModal;
