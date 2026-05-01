import { Badge, Button, Table } from "react-bootstrap";

function CiudadesTable({ ciudades = [], hayBusqueda = false, onEditar, onCambiarEstado }) {
  if (!ciudades.length) {
    return (
      <div className="text-muted py-3">
        {hayBusqueda ? "No se encontraron ciudades con ese criterio." : "No hay ciudades registradas aún."}
      </div>
    );
  }

  return (
    <Table striped bordered hover responsive>
      <thead>
        <tr>
          <th>Código ERP</th>
          <th>Nombre</th>
          <th>Estado</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {ciudades.map((ciudad) => {
          const estado = ciudad.estado || "ACTIVO";
          const esActivo = estado === "ACTIVO";

          return (
            <tr key={ciudad.id || ciudad.codigoERP}>
              <td>{ciudad.codigoERP || "-"}</td>
              <td>{ciudad.nombre || "-"}</td>
              <td>
                <Badge bg={esActivo ? "success" : "secondary"}>{estado}</Badge>
              </td>
              <td>
                <div className="d-flex gap-2">
                  <Button
                    variant="outline-primary"
                    size="sm"
                    onClick={() => onEditar?.(ciudad)}
                  >
                    Editar
                  </Button>
                  <Button
                    variant={esActivo ? "outline-warning" : "outline-success"}
                    size="sm"
                    onClick={() => onCambiarEstado?.(ciudad, esActivo ? "INACTIVO" : "ACTIVO")}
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

export default CiudadesTable;
