import { Row, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

import AdminCard from "./AdminCard";

function Administracion() {


    const usuarioLogueado = JSON.parse(
    localStorage.getItem("usuario-logueado")
    );
    const navigate = useNavigate();

    if (usuarioLogueado?.perfil !== "ADMIN") {

        return (

            <div
                className="text-center mt-5"
            >

                <h3>

                    ⛔ Acceso denegado

                </h3>

                <p>

                    No tiene permisos para ingresar
                    al módulo Administración.

                </p>

            </div>

        );

    }

    return (

        <div>

          <div className="crm-header">

                <h2>

                    ⚙️ Administración

                </h2>

                <p>

                    Configuración general del CRM Comercial

                </p>

            </div>

        <hr className="crm-divider"/>

            <Row className="g-4 justify-content-center">

                <Col lg={6} md={6} sm={12}>

                    <AdminCard
                        icono="👥"
                        titulo="Usuarios"
                        descripcion="Administración de roles, usuarios y permisos del CRM."
                        onClick={() => navigate("/administracion/usuarios")}
                    />

                </Col>

                <Col lg={6} md={6} sm={12}>

                    <AdminCard
                        icono="🌎"
                        titulo="Ciudades"
                        descripcion="Administración de ciudades."
                        onClick={() => navigate("/administracion/ciudades")}
                    />

                </Col>

                <Col lg={6} md={6} sm={12}>

                    <AdminCard
                        icono="⚙️"
                        titulo="Parámetros"
                        descripcion="Catálogos y parámetros generales del CRM."
                        onClick={() => navigate("/administracion/parametros")}
                    />

                </Col>

                <Col lg={6} md={6} sm={12}>

                    <AdminCard
                        icono="📋"
                        titulo="Auditoría"
                        descripcion="Historial de actividades."
                        onClick={() => navigate("/administracion/auditoria")}
                    />

                </Col>

            </Row>

        </div>

    );

}

export default Administracion;