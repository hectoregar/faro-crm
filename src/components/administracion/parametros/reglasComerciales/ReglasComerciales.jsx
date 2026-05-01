import { useEffect, useState } from "react";
import { Alert, Button, Card, Form } from "react-bootstrap";
import { guardarReglasComerciales, obtenerReglasComerciales } from "./reglasComercialesService";

function ReglasComerciales() {
    const [diasRecontactoPerdida, setDiasRecontactoPerdida] = useState(15);
    const [mensaje, setMensaje] = useState("");
    const [tipoMensaje, setTipoMensaje] = useState("success");
    const [estaGuardando, setEstaGuardando] = useState(false);

    useEffect(() => {
        const resultado = obtenerReglasComerciales();
        if (resultado.ok && resultado.datos) {
            setDiasRecontactoPerdida(resultado.datos.diasRecontactoPerdida);
        }
    }, []);

    const manejarGuardar = (event) => {
        event.preventDefault();
        setEstaGuardando(true);
        setMensaje("");

        const resultado = guardarReglasComerciales(diasRecontactoPerdida);
        setEstaGuardando(false);

        if (resultado.ok) {
            setTipoMensaje("success");
            setMensaje(resultado.mensaje);
            return;
        }

        setTipoMensaje("danger");
        setMensaje(resultado.mensaje);
    };

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <div>
                    <h2>📐 Reglas comerciales</h2>
                    <p className="text-muted mb-0">
                        Configuración de reglas automáticas para la gestión comercial.
                    </p>
                </div>
            </div>

            <hr />

            <Card>
                <Card.Body>
                    <Form onSubmit={manejarGuardar}>
                        <Form.Group className="mb-3">
                            <Form.Label>
                                Días sugeridos para recontacto de cotizaciones perdidas
                            </Form.Label>
                            <Form.Control
                                type="number"
                                min="1"
                                max="365"
                                step="1"
                                value={diasRecontactoPerdida}
                                onChange={(event) => setDiasRecontactoPerdida(event.target.value)}
                                required
                            />
                            <Form.Text className="text-muted">
                                Se aplicará cuando una cotización quede PERDIDA y el comercial no defina una próxima fecha de contacto.
                            </Form.Text>
                        </Form.Group>

                        {mensaje && (
                            <Alert variant={tipoMensaje} className="mt-3">
                                {mensaje}
                            </Alert>
                        )}

                        <Button type="submit" variant="primary" disabled={estaGuardando}>
                            {estaGuardando ? "Guardando..." : "Guardar configuración"}
                        </Button>
                    </Form>
                </Card.Body>
            </Card>
        </div>
    );
}

export default ReglasComerciales;
