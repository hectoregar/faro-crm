import { useEffect, useState } from "react";
import { Button, Card, Form } from "react-bootstrap";
import MotivoPerdidaFormModal from "./MotivoPerdidaFormModal";
import MotivosPerdidaTable from "./MotivosPerdidaTable";
import { actualizarMotivoPerdida, cambiarEstadoMotivoPerdida, crearMotivoPerdida, obtenerMotivosPerdida } from "./motivosPerdidaService";

function MotivosPerdida() {
    const [motivos, setMotivos] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [modo, setModo] = useState("crear");
    const [motivoSeleccionado, setMotivoSeleccionado] = useState(null);
    const [busqueda, setBusqueda] = useState("");

    const cargarMotivos = () => {
        setMotivos(obtenerMotivosPerdida());
    };

    useEffect(() => {
        cargarMotivos();
    }, []);

    const handleNuevo = () => {
        setModo("crear");
        setMotivoSeleccionado(null);
        setShowModal(true);
    };

    const handleEditar = (motivo) => {
        setModo("editar");
        setMotivoSeleccionado(motivo);
        setShowModal(true);
    };

    const handleCloseModal = () => setShowModal(false);

    const motivosFiltrados = motivos.filter((motivo) => {
        const textoBusqueda = busqueda.trim().toLowerCase();
        if (!textoBusqueda) {
            return true;
        }

        const nombre = (motivo.nombre || "").toLowerCase();
        const nombreNormalizado = nombre.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        const busquedaNormalizada = textoBusqueda.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

        return nombreNormalizado.includes(busquedaNormalizada);
    });

    const hayBusqueda = busqueda.trim() !== "";

    const handleGuardar = (motivo) => {
        const resultado = modo === "editar"
            ? actualizarMotivoPerdida(motivo)
            : crearMotivoPerdida(motivo);

        if (!resultado.ok) {
            alert(resultado.mensaje);
            return;
        }

        cargarMotivos();
        handleCloseModal();
        alert(resultado.mensaje);
    };

    const handleCambiarEstado = (motivo, estado) => {
        const resultado = cambiarEstadoMotivoPerdida(motivo.id, estado);

        if (!resultado.ok) {
            alert(resultado.mensaje);
            return;
        }

        cargarMotivos();
        alert(resultado.mensaje);
    };

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <div>
                    <h2>📉 Motivos de pérdida</h2>
                    <p className="text-muted mb-0">
                        Catálogo de causas para analizar cotizaciones no efectivas.
                    </p>
                </div>

                <Button variant="primary" onClick={handleNuevo}>
                    Nuevo motivo
                </Button>
            </div>

            <hr />

            <Card>
                <Card.Body>
                    <h5 className="mb-3">Total motivos: {motivos.length}</h5>

                    <Form.Group className="mb-3">
                        <Form.Control
                            type="text"
                            placeholder="Buscar por motivo..."
                            value={busqueda}
                            onChange={(event) => setBusqueda(event.target.value)}
                        />
                    </Form.Group>

                    <MotivosPerdidaTable
                        motivos={motivosFiltrados}
                        hayBusqueda={hayBusqueda}
                        onEditar={handleEditar}
                        onCambiarEstado={handleCambiarEstado}
                    />
                </Card.Body>
            </Card>

            <MotivoPerdidaFormModal
                show={showModal}
                onHide={handleCloseModal}
                motivo={motivoSeleccionado}
                onGuardar={handleGuardar}
                modo={modo}
            />
        </div>
    );
}

export default MotivosPerdida;
