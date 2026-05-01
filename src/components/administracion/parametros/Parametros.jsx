import { Row, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import AdminCard from "../AdminCard";

function Parametros() {
    const navigate = useNavigate();

    return (
        <div>
            <div className="crm-header">
                <h2>⚙️ Parámetros</h2>
                <p>Catálogos y parámetros generales del CRM.</p>
            </div>

            <hr className="crm-divider" />

            <h4 className="mb-3">Catálogos y configuración comercial</h4>
           
            <Row className="g-4 ">
                <Col lg={6} md={6} sm={12}>
                    <AdminCard
                        icono="🌿"
                        titulo="Cultivos"
                        descripcion="Catálogo para clasificar clientes y cotizaciones."
                        onClick={() => navigate("/administracion/cultivos")}
                    />
                </Col>

                <Col lg={6} md={6} sm={12}>
                    <AdminCard
                        icono="📋"
                        titulo="Estados de cotización"
                        descripcion="Catálogo base para los estados de cotización del CRM."
                        onClick={() => navigate("/administracion/parametros/estados-cotizacion")}
                    />
                </Col>

                <Col lg={6} md={6} sm={12}>
                    <AdminCard
                        icono="📉"
                        titulo="Motivos de pérdida"
                        descripcion="Causas para analizar cotizaciones no efectivas."
                        onClick={() => navigate("/administracion/parametros/motivos-perdida")}
                    />
                </Col>
            
            
                <Col lg={6} md={6} sm={12}>
                    <AdminCard
                        icono="📐"
                        titulo="Reglas comerciales"
                        descripcion="Configuración de automatizaciones y criterios comerciales."
                        onClick={() => navigate("/administracion/parametros/reglas-comerciales")}
                    />
                </Col>
            </Row>
        </div>
    );
}

export default Parametros;
