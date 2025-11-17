import Plot from "react-plotly.js";
import type { PlotData } from "plotly.js";   
import "../styles/RadarChart.css";

interface CompoundData {
  nombre: string;
  peso_molecular: number;
  logP: number;
  donadores_H: number;
  aceptores_H: number;
  rotatable_bonds: number;
}

interface RadarChartProps {
  compuestos: CompoundData[];
}

const RadarChart: React.FC<RadarChartProps> = ({ compuestos }) => {
  const labels = [
    "Peso Molecular",
    "logP",
    "Donadores H",
    "Aceptores H",
    "Rotatable Bonds",
  ];

  const colores = [
    "#4CAF50", "#2196F3", "#FF9800", "#9C27B0", "#F44336",
    "#00BCD4", "#E91E63", "#3F51B5", "#CDDC39", "#FF5722",
  ];
  const getColor = (i: number) => colores[i % colores.length];

 
  const data: Partial<PlotData>[] = compuestos.map((c, i) => {
    const color = getColor(i);
    const [r, g, b] = color.match(/\w\w/g)!.map((h) => parseInt(h, 16));
    const fillcolor = `rgba(${r}, ${g}, ${b}, 0.2)`;

    return {
      type: "scatterpolar",
      r: [
        c.peso_molecular,
        c.logP,
        c.donadores_H,
        c.aceptores_H,
        c.rotatable_bonds,
      ],
      theta: labels,
      fill: "toself",
      name: c.nombre,
      line: { color, width: 2 },
      marker: { size: 8, symbol: "circle" },
      fillcolor,
    };
  });


  const maxVal = Math.max(...data.flatMap((d) => d.r as number[]));
  const radialAxisRange = [0, maxVal * 1.1];

  return (
    <div className="radar-chart-container">
      <Plot
        data={data}
        layout={{
          title: {
            text: "Comparación de Propiedades de Compuestos",
            font: { family: "Arial, sans-serif", size: 20, color: "#333" },
          },
          polar: {
            radialaxis: {
              visible: true,
              range: radialAxisRange,
              gridcolor: "#e0e0e0",
              linecolor: "#bdbdbd",
              tickfont: { size: 10, color: "#555" },
            },
            angularaxis: {
              linecolor: "#bdbdbd",
              tickfont: { size: 12, color: "#333" },
            },
          },
          margin: { t: 60, b: 40, l: 40, r: 120 },
          showlegend: true,
          legend: {
            x: 1.05,
            y: 1,
            xanchor: "left",
            yanchor: "top",
            font: { size: 12, color: "#333" },
            bgcolor: "rgba(255,255,255,0.8)",
            bordercolor: "#ccc",
            borderwidth: 1,
          },
          hovermode: "closest",
          font: { family: "Roboto, sans-serif", color: "#444" },
          plot_bgcolor: "white",
          paper_bgcolor: "white",
        }}
        style={{ width: "100%", height: "500px" }}
        config={{ displayModeBar: false, responsive: true }}
      />
    </div>
  );
};

export default RadarChart;
