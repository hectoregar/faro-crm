import { Badge, Button, Table } from "react-bootstrap";

function MotivosPerdidaTable({ motivos = [], hayBusqueda = false, onEditar, onCambiarEstado }) {
    if (!motivos.length) {
        return (
            <div className="text-muted py-3">
                {hayBusqueda ? "No se encontraron motivos de pérdida con ese criterio." : "No hay motivos de pérdida registrados aún."}
            </div>
        );
    }

    return (
        <Table striped bordered hover responsive>
            <thead>
                <tr>
                    <th>Nombre</th>
                    <th>Estado</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody>
                {motivos.map((motivo) => {
                    const estado = motivo.estado || "ACTIVO";
                    const esActivo = estado === "ACTIVO";

                    return (
                        <tr key={motivo.id}>
                            <td>{motivo.nombre || "-"}</td>
                            <td>
                                <Badge bg={esActivo ? "success" : "secondary"}>{estado}</Badge>
                            </td>
                            <td>
                                <div className="d-flex gap-2">
                                    <Button
                                        variant="outline-primary"
                                        size="sm"
                                        onClick={() => onEditar?.(motivo)}
                                    >
                                        Editar
                                    </Button>
                                    <Button
                                        variant={esActivo ? "outline-warning" : "outline-success"}
                                        size="sm"
                                        onClick={() => onCambiarEstado?.(motivo, esActivo ? "INACTIVO" : "ACTIVO")}
                                    >
                                        {esActivo ? "Inactivar" : "Activar"}
                                    </Button>
                                </div>
                            </td>
                        </tr>
                    );
                })}
            </tbody>
        </Table>
    );
}

export default MotivosPerdidaTable;
