import { useEffect, useState } from "react";
import { Button, Card } from "react-bootstrap";
import UsuarioFormModal from "./UsuarioFormModal";
import UsuariosTable from "./UsuariosTable";
import { crearUsuario, obtenerUsuarios, actualizarUsuario } from "./usuariosService";

function Usuarios() {
    const [usuarios, setUsuarios] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [modo, setModo] = useState("crear");
    const [usuarioSeleccionado, setUsuarioSeleccionado] = useState(null);

    const cargarUsuarios = () => {
        setUsuarios(obtenerUsuarios());
    };

    useEffect(() => {
        cargarUsuarios();
    }, []);

    const handleNuevo = () => {
        setModo("crear");
        setUsuarioSeleccionado(null);
        setShowModal(true);
    };

    const handleEditar = (usuario) => {
        setModo("editar");
        setUsuarioSeleccionado(usuario);
        setShowModal(true);
    };

    const handleCloseModal = () => setShowModal(false);

    const handleGuardar = (usuario) => {
        const resultado = modo === "editar"
            ? actualizarUsuario(usuario)
            : crearUsuario(usuario);

        if (!resultado.ok) {
            alert(resultado.mensaje);
            return;
        }

        cargarUsuarios();
        handleCloseModal();
        alert(resultado.mensaje);
    };

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <div>
                    <h2>👥 Usuarios</h2>
                    <p className="text-muted mb-0">
                        Gestión inicial de usuarios del CRM.
                    </p>
                </div>

                <Button variant="primary" onClick={handleNuevo}>
                    Nuevo usuario
                </Button>
            </div>

            <hr />

            <Card>
                <Card.Body>
                    <h5 className="mb-3">Total usuarios: {usuarios.length}</h5>
                    <UsuariosTable usuarios={usuarios} onEditar={handleEditar} />
                </Card.Body>
            </Card>

            <UsuarioFormModal
                show={showModal}
                onHide={handleCloseModal}
                usuario={usuarioSeleccionado}
                onGuardar={handleGuardar}
                modo={modo}
            />
        </div>
    );
}

export default Usuarios;