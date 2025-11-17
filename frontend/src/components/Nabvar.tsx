import { Link, useNavigate } from "react-router-dom";
import "../styles/Navbar.css";
import { useAuth } from "../context/AuthContext";


const Navbar = () => {
  const navigate = useNavigate();
  const { logeado, setLogeado } = useAuth()

  const cerrarSesion = () => {
    localStorage.removeItem("token");
    setLogeado(false);
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/">Inicio</Link>
        <Link to="/buscar">Buscar</Link>
        <Link to="/comparar">Comparar</Link>
        <Link to="/mezclar">Mezclar</Link>
        {logeado && <Link to="/mis-mezclas">Mis Mezclas</Link>}
      </div>

      <div className="navbar-right">
        {logeado ? (
          <button onClick={cerrarSesion}>Cerrar sesión</button>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/registro">Registro</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
