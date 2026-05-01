import { Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import "../styles/Bienvenida.css";
import faroBienvenida from "../assets/faro-bienvenida.png";

function Bienvenida() {
  const navigate = useNavigate();

  return (
    <div className="bienvenida-contenedor">
      <img
        src={faroBienvenida}
        alt="FARO CRM - Tu CRM, tu rumbo, tus resultados"
        className="bienvenida-imagen"
      />

      <Button
        className="bienvenida-boton"
        onClick={() => navigate("/dashboard")}
      >
        Entrar al CRM
      </Button>
    </div>
  );
}

export default Bienvenida;