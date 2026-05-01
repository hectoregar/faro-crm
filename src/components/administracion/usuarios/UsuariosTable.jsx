import { Badge, Button, Table } from "react-bootstrap";

function UsuariosTable({ usuarios = [], onEditar }) {
  if (!usuarios.length) {
    return (
      <div className="text-muted py-3">
        No hay usuarios registrados aún. Puedes crear el primero desde el botón "Nuevo Usuario".
      </div>
    );
  }

  const obtenerRol = (usuario) => usuario.rol || usuario.perfil || "-";
  const obtenerCorreo = (usuario) => usuario.correo || usuario.email || "-";
  const obtenerEstado = (usuario) => usuario.estado || "ACTIVO";

  return (
    <Table striped bordered hover responsive>
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Usuario</th>
          <th>Correo</th>
          <th>Cargo</th>
          <th>Rol</th>
          <th>Estado</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {usuarios.map((usuario) => {
          const rol = obtenerRol(usuario);
          const correo = obtenerCorreo(usuario);
          const estado = obtenerEstado(usuario);

          return (
            <tr key={usuario.id || usuario.usuario}>
              <td>{usuario.nombre || "-"}</td>
              <td>{usuario.usuario || "-"}</td>
              <td>{correo}</td>
              <td>{usuario.cargo || "-"}</td>
              <td>
                <Badge bg={rol === "ADMIN" ? "secondary" : "primary"}>{rol}</Badge>
              </td>
              <td>
                <Badge bg={estado === "ACTIVO" ? "success" : "secondary"}>{estado}</Badge>
              </td>
              <td>
                <Button
                  variant="outline-primary"
                  size="sm"
                  onClick={() => onEditar?.(usuario)}
                >
                  Editar
                </Button>
              </td>
            </tr>
          );
        })}
      </tbody>
    </Table>
  );
}

export default UsuariosTable;
