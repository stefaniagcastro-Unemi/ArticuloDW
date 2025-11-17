import { useEffect, useState } from "react";
import axios from "axios";
import CompoundCard from "../components/CompoundCard";
import "../styles/BuscarCompuestos.css";

interface Compound {
  _id: string;
  nombre: string;
  peso_molecular: number;
  logP: number;
  donadores_H: number;
  aceptores_H: number;
  rotatable_bonds: number;
}

const BuscarCompuestos = () => {
  const [busqueda, setBusqueda] = useState<string>("");
  const [resultados, setResultados] = useState<Compound[]>([]);
  const [mensaje, setMensaje] = useState<string>("");
  const [cargando, setCargando] = useState<boolean>(false);

  useEffect(() => {
    if (busqueda.length >= 2) {
      setCargando(true);
      const timeoutId = setTimeout(() => {
        axios
          .get<Compound[]>(`http://localhost:4000/compuestos/buscar?nombre=${busqueda}`)
          .then((res) => {
            setResultados(res.data);
            setMensaje("");
          })
          .catch(() => {
            setResultados([]);
            setMensaje("Error al buscar compuestos");
          })
          .finally(() => {
            setCargando(false);
          });
      }, 300); 

      return () => clearTimeout(timeoutId);
    } else {
      setResultados([]);
      setCargando(false);
    }
  }, [busqueda]);

  const limpiarBusqueda = () => {
    setBusqueda("");
    setResultados([]);
    setMensaje("");
  };

  return (
    <div className="buscar-compuestos-container">
      <div className="buscar-header">
        <h2 className="buscar-title">
          <span className="title-icon">🧪</span>
          Buscar Compuestos
        </h2>
        <p className="buscar-subtitle">
          Encuentra compuestos químicos por nombre y explora sus propiedades
        </p>
      </div>

      <div className="buscar-input-container">
        <div className="input-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Escribe el nombre del compuesto..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="buscar-input"
          />
          {busqueda && (
            <button 
              onClick={limpiarBusqueda}
              className="clear-button"
              aria-label="Limpiar búsqueda"
            >
              ✕
            </button>
          )}
        </div>
        {busqueda.length > 0 && busqueda.length < 2 && (
          <p className="hint-text">Escribe al menos 2 caracteres para buscar</p>
        )}
      </div>

      {cargando && (
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Buscando compuestos...</p>
        </div>
      )}

      {mensaje && (
        <div className="error-message">
          <span className="error-icon">⚠️</span>
          {mensaje}
        </div>
      )}

      <div className="resultados-container">
        {resultados.length === 0 && busqueda.length >= 2 && !cargando && (
          <div className="no-results">
            <span className="no-results-icon">🔍</span>
            <h3>No se encontraron compuestos</h3>
            <p>Intenta con un término de búsqueda diferente</p>
          </div>
        )}
        
        {resultados.length > 0 && (
          <div className="results-header">
            <h3>Resultados ({resultados.length})</h3>
          </div>
        )}
        
        <div className="compounds-grid">
          {resultados.map((c) => (
            <CompoundCard key={c._id} compuesto={c} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default BuscarCompuestos;