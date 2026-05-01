import { Card, Button } from "react-bootstrap";

function AdminCard({
  titulo,
  descripcion,
  icono,
  textoBoton ="Administrar",
  onClick
}) {

  return (

    <Card
    className="crm-card shadow-sm h-100"
    style={{
      width: "100%"
    }}
  >

      <Card.Body className="d-flex flex-column">

        <Card.Title className="crm-title">
          {icono} {titulo}
        </Card.Title>

        <Card.Text className="crm-card-text">

          {descripcion}

        </Card.Text>

        <Button
          variant="primary"
          className="crm-btn mt-auto"
          onClick={onClick}
>
        {textoBoton}
        </Button>

      </Card.Body>

    </Card>

  );

}

export default AdminCard;