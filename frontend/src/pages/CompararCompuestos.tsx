import { useEffect, useState } from "react";
import axios from "axios";
import CompoundCard from "../components/CompoundCard";
import RadarChart from "../components/RadarChart";
import "../styles/CompararCompuestos.css";

interface Compound {
  _id: string;
  nombre: string;
  peso_molecular: number;
  logP: number;
  donadores_H: number;
  aceptores_H: number;
  rotatable_bonds: number;
}

const CompararCompuestos = () => {
  const [todos, setTodos] = useState<Compound[]>([]);
  const [seleccionados, setSeleccionados] = useState<string[]>([]);
  const [resultados, setResultados] = useState<Compound[]>([]);
  const [cargando, setCargando] = useState<boolean>(false);
  const [cargandoCompuestos, setCargandoCompuestos] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [busqueda, setBusqueda] = useState<string>("");

  useEffect(() => {
    setCargandoCompuestos(true);
    axios
      .get<Compound[]>("http://localhost:4000/compuestos")
      .then((res) => {
        setTodos(res.data);
        setError("");
      })
      .catch((err) => {
        console.error("Error cargando compuestos", err);
        setError("Error al cargar la lista de compuestos");
      })
      .finally(() => {
        setCargandoCompuestos(false);
      });
  }, []);

  const compuestosFiltrados = todos.filter((c) =>
    c.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  const manejarSeleccion = (compuestoId: string) => {
    setSeleccionados((prev) => {
      if (prev.includes(compuestoId)) {
        return prev.filter((id) => id !== compuestoId);
      } else {
        return [...prev, compuestoId];
      }
    });
  };

  const limpiarSeleccion = () => {
    setSeleccionados([]);
    setResultados([]);
  };

  const comparar = async () => {
    if (seleccionados.length < 2) return;
    
    setCargando(true);
    setError("");
    
    try {
      const res = await axios.get<Compound[]>(
        `http://localhost:4000/compuestos/comparar?ids=${seleccionados.join(",")}`
      );
      setResultados(res.data);
    } catch (err) {
      console.error("Error al comparar compuestos", err);
      setError("Error al comparar los compuestos seleccionados");
      setResultados([]);
    } finally {
      setCargando(false);
    }
  };

  const obtenerNombreCompuesto = (id: string) => {
    const compuesto = todos.find((c) => c._id === id);
    return compuesto?.nombre || "Desconocido";
  };

  return (
    <div className="comparar-container">
      <div className="comparar-header">
        <h2 className="comparar-title">
          <span className="title-icon">⚖️</span>
          Comparar Compuestos
        </h2>
        <p className="comparar-subtitle">
          Selecciona múltiples compuestos para comparar sus propiedades químicas
        </p>
      </div>

      <div className="comparar-content">
        <div className="seleccion-panel">
          <div className="panel-header">
            <h3>Seleccionar Compuestos</h3>
            <div className="counter-badge">
              {seleccionados.length} seleccionados
            </div>
          </div>

          <div className="busqueda-container">
            <div className="busqueda-input-wrapper">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Buscar compuestos..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className="busqueda-input"
              />
            </div>
          </div>

          {error && (
            <div className="error-message">
              <span className="error-icon">⚠️</span>
              {error}
            </div>
          )}

          {cargandoCompuestos ? (
            <div className="loading-container">
              <div className="loading-spinner"></div>
              <p>Cargando compuestos...</p>
            </div>
          ) : (
            <div className="compuestos-list">
              {compuestosFiltrados.length === 0 ? (
                <div className="no-compounds">
                  <span className="no-compounds-icon">🔍</span>
                  <p>No se encontraron compuestos</p>
                </div>
              ) : (
                compuestosFiltrados.map((c) => (
                  <div
                    key={c._id}
                    className={`compound-item ${
                      seleccionados.includes(c._id) ? "selected" : ""
                    }`}
                    onClick={() => manejarSeleccion(c._id)}
                  >
                    <div className="compound-info">
                      <span className="compound-name">{c.nombre}</span>
                      <span className="compound-details">
                        PM: {c.peso_molecular.toFixed(2)} | LogP: {c.logP.toFixed(2)}
                      </span>
                    </div>
                    <div className="checkbox-container">
                      <input
                        type="checkbox"
                        checked={seleccionados.includes(c._id)}
                        onChange={() => manejarSeleccion(c._id)}
                        className="compound-checkbox"
                      />
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {seleccionados.length > 0 && (
            <div className="seleccionados-summary">
              <div className="summary-header">
                <h4>Compuestos Seleccionados:</h4>
                <button onClick={limpiarSeleccion} className="clear-selection-btn">
                  Limpiar Todo
                </button>
              </div>
              <div className="selected-tags">
                {seleccionados.map((id) => (
                  <span key={id} className="selected-tag">
                    {obtenerNombreCompuesto(id)}
                    <button
                      onClick={() => manejarSeleccion(id)}
                      className="remove-tag-btn"
                    >
                      ✕
                    </button>
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="action-buttons">
            <button
              className={`comparar-btn ${
                seleccionados.length < 2 ? "disabled" : ""
              }`}
              onClick={comparar}
              disabled={seleccionados.length < 2 || cargando}
            >
              {cargando ? (
                <>
                  <div className="btn-spinner"></div>
                  Comparando...
                </>
              ) : (
                <>
                  <span className="btn-icon">📊</span>
                  Comparar ({seleccionados.length})
                </>
              )}
            </button>
            {seleccionados.length > 0 && seleccionados.length < 2 && (
              <p className="help-text">
                Selecciona al menos 2 compuestos para comparar
              </p>
            )}
          </div>
        </div>

        {resultados.length > 0 && (
          <div className="resultados-panel">
            <div className="resultados-header">
              <h3>Resultados de la Comparación</h3>
              <div className="resultados-count">
                {resultados.length} compuestos comparados
              </div>
            </div>

            <div className="chart-container">
              <div className="chart-header">
                <h4>Gráfico Comparativo</h4>
                <p>Visualización de propiedades químicas</p>
              </div>
              <RadarChart compuestos={resultados} />
            </div>

            <div className="cards-container">
              <div className="cards-header">
                <h4>Detalles de los Compuestos</h4>
              </div>
              <div className="compounds-grid">
                {resultados.map((c) => (
                  <CompoundCard key={c._id} compuesto={c} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CompararCompuestos;