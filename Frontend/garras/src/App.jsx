import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LayoutCargos from "./layout/layoutgeneral.jsx";
import Login from "./components/login/login.jsx";
import LayoutHome from "./layout/layouthome.jsx";
import Home  from "./components/home/home.jsx";
import Cargos from "./components/Cargos/Cargos.jsx";
import Usuarios from "./components/Usuario/usuarios.jsx";
import Personas from "./components/Personas/personas.jsx";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        {/* Rutas con layout */}
        <Route
          path="/home"
          element={
            <LayoutHome>
              <Home />
            </LayoutHome>
          }
        />
        <Route
          path="/cargos"
          element={
            <LayoutCargos>
              <Cargos />
            </LayoutCargos>
          }
        />
        <Route
          path="/usuarios"
          element={
            <LayoutCargos>
              <Usuarios/>
            </LayoutCargos>
          }
        />
        <Route
          path="/personas"
          element={
            <LayoutCargos>
              <Personas/>
            </LayoutCargos>
          }
        />
      </Routes>
    </Router>
  );
}
export default App;