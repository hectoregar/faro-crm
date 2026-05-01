import { Badge, Button, Table } from "react-bootstrap";

function CultivosTable({ cultivos = [], hayBusqueda = false, onEditar, onCambiarEstado }) {
  if (!cultivos.length) {
    return (
      <div className="text-muted py-3">
        {hayBusqueda ? "No se encontraron cultivos con ese criterio." : "No hay cultivos registrados aún."}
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
        {cultivos.map((cultivo) => {
          const estado = cultivo.estado || "ACTIVO";
          const esActivo = estado === "ACTIVO";

          return (
            <tr key={cultivo.id || cultivo.nombre}>
              <td>{cultivo.nombre || "-"}</td>
              <td>
                <Badge bg={esActivo ? "success" : "secondary"}>{estado}</Badge>
              </td>
              <td>
                <div className="d-flex gap-2">
                  <Button
                    variant="outline-primary"
                    size="sm"
                    onClick={() => onEditar?.(cultivo)}
                  >
                    Editar
                  </Button>
                  <Button
                    variant={esActivo ? "outline-warning" : "outline-success"}
                    size="sm"
                    onClick={() => onCambiarEstado?.(cultivo, esActivo ? "INACTIVO" : "ACTIVO")}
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

export default CultivosTable;
