import { Navbar, Nav, Container } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import faroIcono from "../assets/faro-icono-navbar.png";
import "../styles/Menu.css";

function Menu() {

  const navigate = useNavigate();

  const cerrarSesion = () => {

    localStorage.removeItem("usuario-logueado");

    navigate("/login", { replace: true });

  };

  const usuarioLogueado =
    JSON.parse(
      localStorage.getItem(
          "usuario-logueado"
      )
    );
  return (

    <Navbar
      expand="lg"
      className="mb-4"
      style={{ backgroundColor: "#054bb4" }}
      variant="dark"
    >

      <Container>

        <Navbar.Brand
          className="marca-faro"
          onClick={() => navigate("/dashboard")}
        >
          <img
            src={faroIcono}
            alt="FARO CRM"
            className="marca-faro-icono"
          />

          <span>FARO CRM</span>
        </Navbar.Brand>

        <Nav className="me-auto">

          <Nav.Link
            onClick={() => navigate("/dashboard")}
          >
            🏠 Dashboard
          </Nav.Link>

          <Nav.Link
            onClick={() => navigate("/clientes")}
          >
            👥 Clientes
          </Nav.Link>

                    {
            usuarioLogueado?.perfil === "ADMIN" && (

          <Nav.Link
              onClick={() =>
                  navigate("/administracion")
              }
          >
              ⚙️ Administración
          </Nav.Link>

          )
          }
        </Nav>

        <Nav>

          <Nav.Link
            onClick={cerrarSesion}
          >
            🚪 Salir
          </Nav.Link>

        </Nav>

      </Container>

    </Navbar>

  );

}

export default Menu;