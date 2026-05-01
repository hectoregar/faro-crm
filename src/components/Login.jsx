import { useState } from "react";
import { Form, Button, Card, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";


function Login() {

  const navigate = useNavigate();

  const [usuario, setUsuario] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [error, setError] =
    useState("");

  const ingresar = () => {

    const usuarios =
      JSON.parse(
        localStorage.getItem(
          "usuarios-prod"
        )
      ) || [];

    const usuarioEncontrado =
      usuarios.find(
        u =>
          u.usuario === usuario &&
          u.password === password
      );

    if (!usuarioEncontrado) {

      setError(
        "Usuario o contraseña incorrectos"
      );

      return;

    }

    console.log("LOGIN OK");
    console.log(usuarioEncontrado);

    setError("");

    localStorage.setItem(
      "usuario-logueado",
      JSON.stringify(
        usuarioEncontrado
      )
    );

    console.log(
  "LOGIN CORRECTO"
);

console.log(
  usuarioEncontrado
);
 
window.location.href = "/bienvenida";

  };

  return (

    <div
      style={{
        maxWidth: "450px",
        margin: "100px auto"
      }}
    >

      <Card>

        <Card.Body>

          <h3
            className="text-center mb-4"
          >
            FARO CRM
          </h3>

          <Form.Group
            className="mb-3"
          >

            <Form.Label>
              Usuario
            </Form.Label>

            <Form.Control
              value={usuario}
              onFocus={() => setError("")}
              onChange={(e) =>
              setUsuario(
              e.target.value
              )
                }
            />

          </Form.Group>

          <Form.Group
            className="mb-3"
          >

            <Form.Label>
              Contraseña
            </Form.Label>

            <Form.Control
              type="password"
              value={password}
              onFocus={() => setError("")}
              onChange={(e) =>
                setPassword(
                  e.target.value
                )
              }
            />

          </Form.Group>

          {
            error && (

              <Alert
                variant="danger"
              >
                {error}
              </Alert>

            )
          }

          <Button
            variant="primary"
            onClick={ingresar}
            className="w-100"
          >
            Ingresar
          </Button>

        </Card.Body>

      </Card>

    </div>

  );

}

export default Login;