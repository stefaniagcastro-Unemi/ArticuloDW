import { BrowserRouter, Routes, Route } from "react-router-dom";
import './styles/App.css';
import Navbar from "./components/Nabvar";
import Home from "./pages/Home";
import Registro from "./pages/Registro";
import Login from "./pages/Login";
import MisMezclas from "./pages/MisMezclas";
import CompararCompuestos from "./pages/CompararCompuestos";
import BuscarCompuestos from "./pages/BuscarCompuestos";
import MezclarCompuestos from "./pages/MezclarCompuestos";
import { AuthProvider } from './context/AuthContext';

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <div style={{ padding: "1rem" }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/registro" element={<Registro />} />
            <Route path="/login" element={<Login />} />
            <Route path="/mis-mezclas" element={<MisMezclas />} />
            <Route path="/comparar" element={<CompararCompuestos />} />
            <Route path="/buscar" element={<BuscarCompuestos />} />
            <Route path="/mezclar" element={<MezclarCompuestos />} />
          </Routes>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
