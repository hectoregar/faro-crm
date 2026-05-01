import { useEffect, useState } from "react";
import { Button, Card, Form } from "react-bootstrap";
import CultivoFormModal from "./CultivoFormModal";
import CultivosTable from "./CultivosTable";
import { cambiarEstadoCultivo, crearCultivo, obtenerCultivos, actualizarCultivo } from "./cultivosService";

function Cultivos() {
    const [cultivos, setCultivos] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [modo, setModo] = useState("crear");
    const [cultivoSeleccionado, setCultivoSeleccionado] = useState(null);
    const [busqueda, setBusqueda] = useState("");

    const cargarCultivos = () => {
        setCultivos(obtenerCultivos());
    };

    useEffect(() => {
        cargarCultivos();
    }, []);

    const handleNuevo = () => {
        setModo("crear");
        setCultivoSeleccionado(null);
        setShowModal(true);
    };

    const handleEditar = (cultivo) => {
        setModo("editar");
        setCultivoSeleccionado(cultivo);
        setShowModal(true);
    };

    const handleCloseModal = () => setShowModal(false);

    const cultivosFiltrados = cultivos.filter((cultivo) => {
        const textoBusqueda = busqueda.trim().toLowerCase();
        if (!textoBusqueda) {
            return true;
        }

        const nombre = (cultivo.nombre || "").toLowerCase();
        const nombreNormalizado = nombre.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        const busquedaNormalizada = textoBusqueda.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

        return nombreNormalizado.includes(busquedaNormalizada);
    });

    const hayBusqueda = busqueda.trim() !== "";

    const handleGuardar = (cultivo) => {
        const resultado = modo === "editar"
            ? actualizarCultivo(cultivo)
            : crearCultivo(cultivo);

        if (!resultado.ok) {
            alert(resultado.mensaje);
            return;
        }

        cargarCultivos();
        handleCloseModal();
        alert(resultado.mensaje);
    };

    const handleCambiarEstado = (cultivo, estado) => {
        const resultado = cambiarEstadoCultivo(cultivo.id, estado);

        if (!resultado.ok) {
            alert(resultado.mensaje);
            return;
        }

        cargarCultivos();
        alert(resultado.mensaje);
    };

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <div>
                    <h2>🌿 Cultivos</h2>
                    <p className="text-muted mb-0">
                        Gestión del catálogo de cultivos del CRM.
                    </p>
                </div>

                <Button variant="primary" onClick={handleNuevo}>
                    Nuevo cultivo
                </Button>
            </div>

            <hr />

            <Card>
                <Card.Body>
                    <h5 className="mb-3">Total cultivos: {cultivos.length}</h5>

                    <Form.Group className="mb-3">
                        <Form.Control
                            type="text"
                            placeholder="Buscar por nombre..."
                            value={busqueda}
                            onChange={(event) => setBusqueda(event.target.value)}
                        />
                    </Form.Group>

                    <CultivosTable
                        cultivos={cultivosFiltrados}
                        hayBusqueda={hayBusqueda}
                        onEditar={handleEditar}
                        onCambiarEstado={handleCambiarEstado}
                    />
                </Card.Body>
            </Card>

            <CultivoFormModal
                show={showModal}
                onHide={handleCloseModal}
                cultivo={cultivoSeleccionado}
                onGuardar={handleGuardar}
                modo={modo}
            />
        </div>
    );
}

export default Cultivos;
