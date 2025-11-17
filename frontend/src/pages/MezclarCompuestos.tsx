import { useEffect, useState } from "react";
import axios from "axios";
import CompoundCard from "../components/CompoundCard";
import MezclaChart from "../components/MezclaChart";
import "../styles/MezclarCompuestos.css";

interface Compound {
  _id: string;
  nombre: string;
  peso_molecular: number;
  logP: number;
  donadores_H: number;
  aceptores_H: number;
  rotatable_bonds: number;
}

const MezclarCompuestos = () => {
  const [todos, setTodos] = useState<Compound[]>([]);
  const [seleccionados, setSeleccionados] = useState<string[]>([]);
  const [mezcla, setMezcla] = useState<Compound | null>(null);
  const [error, setError] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [cargandoCompuestos, setCargandoCompuestos] = useState<boolean>(true);
  const [busqueda, setBusqueda] = useState<string>("");
  const [mostrarDetalles, setMostrarDetalles] = useState<boolean>(false);

  useEffect(() => {
    setCargandoCompuestos(true);
    axios
      .get<Compound[]>("http://localhost:4000/compuestos")
      .then((res) => {
        setTodos(res.data);
        setError("");
      })
      .catch((err) => {
        console.error("Error al cargar compuestos", err);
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
    setMezcla(null);
    setError("");
  };

  const obtenerNombreCompuesto = (id: string) => {
    const compuesto = todos.find((c) => c._id === id);
    return compuesto?.nombre || "Desconocido";
  };

  const mezclar = async () => {
    setError("");
    setMezcla(null);
    setIsLoading(true);

    if (seleccionados.length < 2) {
      setError("Debes seleccionar al menos 2 compuestos para mezclar");
      setIsLoading(false);
      return;
    }

    const token = localStorage.getItem("token") 
    
    try {
      const res = await axios.post("http://localhost:4000/compuestos/mezclar", {
        ids: seleccionados
      }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setMezcla(res.data.mezcla);
    } catch (err: any) {
      setError(err.response?.data?.error || "Error al mezclar compuestos");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mezclar-container">
      <div className="mezclar-header">
        <h2 className="mezclar-title">
          <span className="title-icon">🧬</span>
          Mezclar Compuestos
        </h2>
        <p className="mezclar-subtitle">
          Combina múltiples compuestos químicos y descubre las propiedades de la nueva mezcla
        </p>
      </div>

      <div className="mezclar-content">
        <div className="seleccion-panel">
          <div className="panel-header">
            <h3>Seleccionar Compuestos</h3>
            <div className="counter-badge">
              {seleccionados.length} de {todos.length}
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
              <div className="list-header">
                <span className="toggle-details" onClick={() => setMostrarDetalles(!mostrarDetalles)}>
                  {mostrarDetalles ? "🔼 Ocultar detalles" : "🔽 Mostrar detalles"}
                </span>
              </div>
              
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
                      <div className="compound-main">
                        <span className="compound-name">{c.nombre}</span>
                        <div className="compound-badge">MW: {c.peso_molecular.toFixed(2)}</div>
                      </div>
                      {mostrarDetalles && (
                        <div className="compound-details">
                          <span className="detail-item">LogP: {c.logP.toFixed(2)}</span>
                          <span className="detail-item">H-Don: {c.donadores_H}</span>
                          <span className="detail-item">H-Acc: {c.aceptores_H}</span>
                          <span className="detail-item">Rot-B: {c.rotatable_bonds}</span>
                        </div>
                      )}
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
                <h4>Compuestos para Mezclar:</h4>
                <button onClick={limpiarSeleccion} className="clear-selection-btn">
                  Limpiar Todo
                </button>
              </div>
              <div className="selected-tags">
                {seleccionados.map((id) => (
                  <span key={id} className="selected-tag">
                    {obtenerNombreCompuesto(id)}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        manejarSeleccion(id);
                      }}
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
              className={`mezclar-btn ${
                seleccionados.length < 2 ? "disabled" : ""
              }`}
              onClick={mezclar}
              disabled={seleccionados.length < 2 || isLoading}
            >
              {isLoading ? (
                <>
                  <div className="btn-spinner"></div>
                  Creando Mezcla...
                </>
              ) : (
                <>
                  <span className="btn-icon">🧪</span>
                  Crear Mezcla ({seleccionados.length})
                </>
              )}
            </button>
            {seleccionados.length > 0 && seleccionados.length < 2 && (
              <p className="help-text">
                Selecciona al menos 2 compuestos para crear una mezcla
              </p>
            )}
          </div>
        </div>

        {mezcla && (
          <div className="resultado-panel">
            <div className="resultado-header">
              <h3>
                <span className="result-icon">✨</span>
                Nueva Mezcla Creada
              </h3>
              <div className="success-badge">
                Mezcla exitosa
              </div>
            </div>

            <div className="resultado-content">
              <div className="mezcla-info">
                <div className="info-header">
                  <h4>Propiedades de la Mezcla</h4>
                  <p>Resultado combinado de {seleccionados.length} compuestos</p>
                </div>
                <div className="compound-center">
                  <CompoundCard compuesto={mezcla} />
                </div>
              </div>

              <div className="chart-section">
                <div className="chart-header">
                  <h4>Análisis Visual</h4>
                  <p>Gráfico de propiedades de la mezcla</p>
                </div>
                <div className="chart-wrapper">
                  <MezclaChart mezcla={mezcla} />
                </div>
              </div>

              <div className="componentes-section">
                <h4>Componentes Utilizados</h4>
                <div className="componentes-list">
                  {seleccionados.map((id, index) => {
                    const compuesto = todos.find(c => c._id === id);
                    return compuesto ? (
                      <div key={id} className="componente-item">
                        <span className="componente-numero">{index + 1}</span>
                        <span className="componente-nombre">{compuesto.nombre}</span>
                        <span className="componente-peso">MW: {compuesto.peso_molecular.toFixed(2)}</span>
                      </div>
                    ) : null;
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MezclarCompuestos;