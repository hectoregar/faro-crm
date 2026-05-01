import { useEffect, useState } from "react";
import { Button, Card, Form } from "react-bootstrap";
import CiudadFormModal from "./CiudadFormModal";
import CiudadesTable from "./CiudadesTable";
import { cambiarEstadoCiudad, crearCiudad, obtenerCiudades, actualizarCiudad } from "./ciudadesService";

function Ciudades() {
    const [ciudades, setCiudades] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [modo, setModo] = useState("crear");
    const [ciudadSeleccionada, setCiudadSeleccionada] = useState(null);
    const [busqueda, setBusqueda] = useState("");

    const cargarCiudades = () => {
        setCiudades(obtenerCiudades());
    };

    useEffect(() => {
        cargarCiudades();
    }, []);

    const handleNuevo = () => {
        setModo("crear");
        setCiudadSeleccionada(null);
        setShowModal(true);
    };

    const handleEditar = (ciudad) => {
        setModo("editar");
        setCiudadSeleccionada(ciudad);
        setShowModal(true);
    };

    const handleCloseModal = () => setShowModal(false);

    const ciudadesFiltradas = ciudades.filter((ciudad) => {
        const textoBusqueda = busqueda.trim().toLowerCase();
        if (!textoBusqueda) {
            return true;
        }

        const codigoERP = (ciudad.codigoERP || "").toLowerCase();
        const nombre = (ciudad.nombre || "").toLowerCase();
        const codigoNormalizado = codigoERP.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        const nombreNormalizado = nombre.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        const busquedaNormalizada = textoBusqueda.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

        return codigoNormalizado.includes(busquedaNormalizada) || nombreNormalizado.includes(busquedaNormalizada);
    });

    const hayBusqueda = busqueda.trim() !== "";

    const handleGuardar = (ciudad) => {
        const resultado = modo === "editar"
            ? actualizarCiudad(ciudad)
            : crearCiudad(ciudad);

        if (!resultado.ok) {
            alert(resultado.mensaje);
            return;
        }

        cargarCiudades();
        handleCloseModal();
        alert(resultado.mensaje);
    };

    const handleCambiarEstado = (ciudad, estado) => {
        const resultado = cambiarEstadoCiudad(ciudad.id, estado);

        if (!resultado.ok) {
            alert(resultado.mensaje);
            return;
        }

        cargarCiudades();
        alert(resultado.mensaje);
    };

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <div>
                    <h2>🌎 Ciudades</h2>
                    <p className="text-muted mb-0">
                        Gestión de ciudades del CRM.
                    </p>
                </div>

                <Button variant="primary" onClick={handleNuevo}>
                    Nueva ciudad
                </Button>
            </div>

            <hr />

            <Card>
                <Card.Body>
                    <h5 className="mb-3">Total ciudades: {ciudades.length}</h5>

                    <Form.Group className="mb-3">
                        <Form.Control
                            type="text"
                            placeholder="Buscar por código ERP o ciudad..."
                            value={busqueda}
                            onChange={(event) => setBusqueda(event.target.value)}
                        />
                    </Form.Group>

                    <CiudadesTable
                        ciudades={ciudadesFiltradas}
                        hayBusqueda={hayBusqueda}
                        onEditar={handleEditar}
                        onCambiarEstado={handleCambiarEstado}
                    />
                </Card.Body>
            </Card>

            <CiudadFormModal
                show={showModal}
                onHide={handleCloseModal}
                ciudad={ciudadSeleccionada}
                onGuardar={handleGuardar}
                modo={modo}
            />
        </div>
    );
}

export default Ciudades;
