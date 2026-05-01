import { useEffect, useState } from "react";
import { Card, Form } from "react-bootstrap";
import EstadosCotizacionTable from "./EstadosCotizacionTable";
import { obtenerEstadosCotizacion } from "./estadosCotizacionService";

function EstadosCotizacion() {
    const [estados, setEstados] = useState([]);
    const [busqueda, setBusqueda] = useState("");

    useEffect(() => {
        setEstados(obtenerEstadosCotizacion());
    }, []);

    const estadosFiltrados = estados.filter((estado) => {
        const textoBusqueda = busqueda.trim().toLowerCase();
        if (!textoBusqueda) {
            return true;
        }

        const nombre = (estado.nombre || "").toLowerCase();
        const nombreNormalizado = nombre.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        const busquedaNormalizada = textoBusqueda.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

        return nombreNormalizado.includes(busquedaNormalizada);
    });

    const hayBusqueda = busqueda.trim() !== "";

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <div>
                    <h2>📋 Estados de cotización</h2>
                    <p className="text-muted mb-0">
                        Catálogo base de estados para las cotizaciones del CRM.
                    </p>
                </div>
            </div>

            <hr />

            <Card>
                <Card.Body>
                    <h5 className="mb-3">Total estados: {estados.length}</h5>

                    <Form.Group className="mb-3">
                        <Form.Control
                            type="text"
                            placeholder="Buscar por estado..."
                            value={busqueda}
                            onChange={(event) => setBusqueda(event.target.value)}
                        />
                    </Form.Group>

                    <EstadosCotizacionTable
                        estados={estadosFiltrados}
                        hayBusqueda={hayBusqueda}
                    />
                </Card.Body>
            </Card>
        </div>
    );
}

export default EstadosCotizacion;
