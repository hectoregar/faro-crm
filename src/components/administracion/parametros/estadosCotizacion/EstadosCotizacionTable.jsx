import { Badge, Table } from "react-bootstrap";
import { obtenerTextoVisibleEstado } from "./estadosCotizacionService";

function EstadosCotizacionTable({ estados = [], hayBusqueda = false }) {
  if (!estados.length) {
    return (
      <div className="text-muted py-3">
        {hayBusqueda ? "No se encontraron estados de cotización con ese criterio." : "No hay estados de cotización registrados aún."}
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
        {estados.map((estado) => {
          const visibleName = obtenerTextoVisibleEstado(estado.nombre);
          const isActivo = estado.estado === "ACTIVO";

          return (
            <tr key={estado.id || estado.nombre}>
              <td>{visibleName}</td>
              <td>
                <Badge bg={isActivo ? "success" : "secondary"}>{estado.estado || "ACTIVO"}</Badge>
              </td>
              <td>Base del sistema</td>
            </tr>
          );
        })}
      </tbody>
    </Table>
  );
}

export default EstadosCotizacionTable;
