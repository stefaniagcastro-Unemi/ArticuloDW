import "../styles/CompoundCard.css";

interface CompoundProps {
  compuesto: {
    nombre: string;
    peso_molecular: number;
    logP: number;
    donadores_H: number;
    aceptores_H: number;
    rotatable_bonds: number;
  };
  onClick?: () => void;
  onDelete?: () => void;
  highlighted?: boolean;
}

const CompoundCard: React.FC<CompoundProps> = ({ compuesto, onClick, highlighted = false }) => {
  const isGoodMolecularWeight = compuesto.peso_molecular >= 150 && compuesto.peso_molecular <= 500;
  
  const isGoodLogP = compuesto.logP >= -0.4 && compuesto.logP <= 5.6;

  return (
    <div 
      className={`compound-card ${highlighted ? 'highlighted' : ''}`}
      onClick={onClick}
      aria-label={`Compound details for ${compuesto.nombre}`}
    >
      <div className="compound-header">
        <h3 className="compound-title">{compuesto.nombre}</h3>
        {highlighted && <span className="badge">Featured</span>}
      </div>
      
      <div className="compound-details">
        <div className="detail-row">
          <span className="detail-label">Peso molecular:</span>
          <span className={`detail-value ${!isGoodMolecularWeight ? 'warning' : ''}`}>
            {compuesto.peso_molecular.toFixed(2)}
            {!isGoodMolecularWeight && <span className="tooltip">Peso Molecular fuera de rango</span>}
          </span>
        </div>
        
        <div className="detail-row">
          <span className="detail-label">logP:</span>
          <span className={`detail-value ${!isGoodLogP ? 'warning' : ''}`}>
            {compuesto.logP.toFixed(2)}
            {!isGoodLogP && <span className="tooltip">Fuera de rango(-0.4 to 5.6)</span>}
          </span>
        </div>
        
        <div className="detail-row">
          <span className="detail-label">Donadores H:</span>
          <span className="detail-value">{compuesto.donadores_H}</span>
        </div>
        
        <div className="detail-row">
          <span className="detail-label">Aceptores H:</span>
          <span className="detail-value">{compuesto.aceptores_H}</span>
        </div>
        
        <div className="detail-row">
          <span className="detail-label">Rotatable Bonds:</span>
          <span className="detail-value">{compuesto.rotatable_bonds}</span>
        </div>
      </div>
      
      {onClick && <div className="click-hint">Click for more details</div>}
    </div>
  );
};

export default CompoundCard;