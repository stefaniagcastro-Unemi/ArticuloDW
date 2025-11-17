import Plot from "react-plotly.js";
import "../styles/MezclaChart.css";

interface Mezcla {
  nombre: string;
  peso_molecular: number;
  logP: number;
  donadores_H: number;
  aceptores_H: number;
  rotatable_bonds: number;
}

interface Props {
  mezcla: Mezcla;
}

const MezclaChart: React.FC<Props> = ({ mezcla }) => {
  const labels = [
    "Peso Molecular",
    "logP",
    "Donadores H",
    "Aceptores H",
    "Rotatable Bonds"
  ];

  const values = [
    mezcla.peso_molecular,
    mezcla.logP,
    mezcla.donadores_H,
    mezcla.aceptores_H,
    mezcla.rotatable_bonds
  ];

  const maxValue = Math.max(...values);
  const range = [0, maxValue + (maxValue * 0.2)];

  return (
    <div className="mezcla-chart-container">
      <div className="chart-header">
        <h3 className="chart-title">{mezcla.nombre}</h3>
        <div className="chart-subtitle">Propiedades Moleculares</div>
      </div>
      
      <div className="chart-wrapper">
        <Plot
          data={[
            {
              type: "scatterpolar",
              r: values,
              theta: labels,
              fill: "toself",
              name: mezcla.nombre,
              line: { color: "#6366f1", width: 2 },
              fillcolor: "rgba(99, 102, 241, 0.2)",
              marker: { color: "#6366f1", size: 6 }
            }
          ]}
          layout={{
            polar: {
              bgcolor: "rgba(255, 255, 255, 0)",
              radialaxis: {
                visible: true,
                range: range,
                color: "#64748b",
                gridcolor: "#e2e8f0",
                linecolor: "#e2e8f0",
                tickfont: { color: "#64748b" }
              },
              angularaxis: {
                color: "#64748b",
                gridcolor: "#e2e8f0",
                linecolor: "#e2e8f0",
                tickfont: { color: "#64748b" }
              }
            },
            margin: { t: 20, r: 20, l: 20, b: 20 },
            paper_bgcolor: "rgba(0,0,0,0)",
            plot_bgcolor: "rgba(0,0,0,0)",
            font: { family: "'Inter', sans-serif" },
            hoverlabel: {
              bgcolor: "#1e293b",
              font: { color: "#ffffff" }
            }
          }}
          config={{
            displayModeBar: false,
            responsive: true
          }}
          style={{ width: "100%", height: "100%", minHeight: "400px" }}
        />
      </div>

      <div className="property-grid">
        {labels.map((label, index) => (
          <div key={index} className="property-item">
            <div className="property-label">{label}</div>
            <div className="property-value">{values[index]}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MezclaChart;