import Menu from "./components/Menu";
import Bienvenida from "./components/Bienvenida";
import Dashboard from "./components/Dashboard";
import { Routes, Route } from "react-router-dom";
import Clientes from "./components/Clientes";
import CotizacionesTable from "./components/CotizacionesTable";
import Login from "./components/Login";
import Administracion from "./components/administracion/Administracion";
import Usuarios from "./components/administracion/usuarios/Usuarios";
import Ciudades from "./components/administracion/ciudades/Ciudades";
import Cultivos from "./components/administracion/cultivos/Cultivos";
import Parametros from "./components/administracion/parametros/Parametros";
import EstadosCotizacion from "./components/administracion/parametros/estadosCotizacion/EstadosCotizacion";
import ReglasComerciales from "./components/administracion/parametros/reglasComerciales/ReglasComerciales";
import MotivosPerdida from "./components/administracion/parametros/motivosPerdida/MotivosPerdida";




function App() {
  
  const usuarioLogueado =
  JSON.parse(
    localStorage.getItem(
      "usuario-logueado"
    )
  );
  
  
  return (
    <div className="container mt-4">
  

  {usuarioLogueado && (
    <Menu />
  )}

  <Routes>

    <Route
      path="/login"
      element={<Login />}
    />

    <Route
      path="/"
      element={
        usuarioLogueado
          ? <Dashboard />
          : <Login />
      }
    />

  <Route
    path="/bienvenida"
    element={
      usuarioLogueado
        ? <Bienvenida />
        : <Login />
    }
  />
    <Route
  path="/dashboard"
  element={
    usuarioLogueado
      ? <Dashboard />
      : <Login />
  }
/>

    <Route
      path="/cliente/:clienteId"
      element={
        usuarioLogueado
          ? <CotizacionesTable />
          : <Login />
      }
    />

    <Route
    path="/administracion"
    element={
      usuarioLogueado
        ? <Administracion />
        : <Login />
    }
  />

  <Route
  path="/clientes"
  element={
    usuarioLogueado
      ? <Clientes />
      : <Login />
  }
/>

  <Route
    path="/administracion/usuarios"
    element={
        usuarioLogueado
            ? <Usuarios />
            : <Login />
    }
  />

  <Route
    path="/administracion/ciudades"
    element={
        usuarioLogueado
            ? <Ciudades />
            : <Login />
    }
  />

  <Route
    path="/administracion/parametros"
    element={
        usuarioLogueado
            ? <Parametros />
            : <Login />
    }
  />

  <Route
    path="/administracion/cultivos"
    element={
        usuarioLogueado
            ? <Cultivos />
            : <Login />
    }
  />

  <Route
    path="/administracion/parametros/estados-cotizacion"
    element={
        usuarioLogueado
            ? <EstadosCotizacion />
            : <Login />
    }
  />

  <Route
    path="/administracion/parametros/reglas-comerciales"
    element={
        usuarioLogueado
            ? <ReglasComerciales />
            : <Login />
    }
  />

  <Route
    path="/administracion/parametros/motivos-perdida"
    element={
        usuarioLogueado
            ? <MotivosPerdida />
            : <Login />
    }
  />

  </Routes>

  
</div>
  );
}

export default App;
