import { useEffect, useState } from "react";
import axios from "axios";
import MezclaChart from "../components/MezclaChart";
import "../styles/MisMezclas.css";

interface Mezcla {
  _id: string;
  nombre: string;
  peso_molecular: number;
  logP: number;
  donadores_H: number;
  aceptores_H: number;
  rotatable_bonds: number;
}

const MisMezclas = () => {
  const [mezclas, setMezclas] = useState<Mezcla[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    axios
      .get<Mezcla[]>("http://localhost:4000/compuestos/mis-mezclas", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setMezclas(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error cargando mezclas", err);
        setLoading(false);
      });
  }, []);

  const eliminarMezcla = async (id: string) => {
    const token = localStorage.getItem("token");
    const confirmar = window.confirm("¿Seguro que deseas eliminar esta mezcla?");

    if (!confirmar) return;

    try {
      await axios.delete(`http://localhost:4000/compuestos/mis-mezclas/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMezclas((prev) => prev.filter((m) => m._id !== id));
      alert("Mezcla eliminada exitosamente ✅");
    } catch (err) {
      alert("Error al eliminar la mezcla ❌");
      console.log(err);
    }
  };

  if (loading) {
    return (
      <div className="mis-mezclas-container">
        <div className="loading-spinner">Cargando mezclas...</div>
      </div>
    );
  }

  return (
    <div className="mis-mezclas-container">
      <h2 className="mis-mezclas-title">Mis Mezclas Guardadas</h2>
      
      {mezclas.length === 0 ? (
        <div className="no-mezclas">
          <p>No tienes mezclas guardadas aún</p>
        </div>
      ) : (
        mezclas.map((mezcla) => (
          <div className="mezcla-card" key={mezcla._id}>
            <div className="mezcla-header">
              <h3 className="mezcla-nombre">{mezcla.nombre}</h3>
              <button
                className="delete-button"
                onClick={() => eliminarMezcla(mezcla._id)}
                title="Eliminar mezcla"
              >
                🗑️
              </button>
            </div>
            <MezclaChart mezcla={mezcla} />
          </div>
        ))
      )}
    </div>
  );
};

export default MisMezclas;