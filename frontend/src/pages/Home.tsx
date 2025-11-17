import "../styles/Home.css";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

const Home = () => {
  const {logeado} = useAuth()
  return (
    <div className="home-container">
      <div className="home-box">
        <h1 className="home-title">Bienvenido a <span className="highlight">StreptoVisual</span></h1>
        <p className="home-subtitle">Explora, mezcla y compara compuestos bioactivos de forma interactiva.</p>
        
        <div className="home-features">
          <div className="feature-card">
            <div className="feature-icon">🔬</div>
            <h3>Análisis Visual</h3>
            <p>Visualiza interacciones moleculares de manera intuitiva.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🧪</div>
            <h3>Mezclas Personalizadas</h3>
            <p>Crea y prueba tus propias combinaciones de compuestos.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Comparación de Datos</h3>
            <p>Analiza resultados y encuentra patrones importantes.</p>
          </div>
        </div>
        
        {!logeado && (
          <div className="home-cta">
            <p>Inicia sesión o regístrate para comenzar a trabajar con tus mezclas personalizadas.</p>
            <div className="cta-buttons">
              <Link  to="/login" className="btn-primary" >Iniciar Sesión</Link>
              <Link to="/registro" className="btn-secondary">Registrarse</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;