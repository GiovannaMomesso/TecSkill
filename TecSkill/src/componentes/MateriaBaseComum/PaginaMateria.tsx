import { useParams, Link } from "react-router-dom";
import { infoBaseComum } from "../../data/BaseComumData";
import "../../App.css";

const PaginaMateria = () => {
  const { id } = useParams<{ id: string }>();
  const materia = id ? infoBaseComum[id] : null;

  if (!materia) {
    return (
      <div className="content-wrapper">
        <h2 style={{ color: "#fff" }}>Matéria não encontrada</h2>
        <Link to="/base-comum" className="back-link">← Voltar</Link>
      </div>
    );
  }

  return (
    <div className="content-wrapper">
      {/* Botão Voltar igual ao da Técnica */}
      <Link to="/base-comum" className="back-link" style={{ marginBottom: '20px', display: 'block', textDecoration: 'none', color: 'rgba(255,255,255,0.6)' }}>
        ← Voltar para Base Comum
      </Link>

      <section className="glass-section" style={{ flexDirection: 'column', alignItems: 'flex-start', borderLeft: '5px solid #e63946' }}>
        
        <div className="text-container">
          <span className="badge">Ensino Médio</span>
          <h2 style={{ fontSize: '2rem', margin: '10px 0' }}>{materia.titulo}</h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '30px' }}>{materia.desc}</p>
        </div>

        <h3 style={{ color: '#fff', marginBottom: '20px' }}>Materiais Disponíveis</h3>

        {/* LISTA DE MATERIAIS IGUAL AO PRINT */}
        <div className="materiais-lista" style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '15px' }}>
          
          {/* Card de Material 1 */}
          <div className="material-item-card" style={{ 
            background: 'rgba(255, 255, 255, 0.05)', 
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderLeft: '4px solid #e63946',
            borderRadius: '12px',
            padding: '20px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div>
              <h4 style={{ margin: '0 0 5px 0', color: '#fff' }}>Plano de Ensino</h4>
              <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)' }}>PDF • 2MB • Semestre Atual</span>
            </div>
            <button style={{ 
              background: 'transparent', 
              border: '1px solid #e63946', 
              color: '#e63946', 
              padding: '8px 25px', 
              borderRadius: '20px',
              fontSize: '0.75rem',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              cursor: 'pointer'
            }}>Visualizar</button>
          </div>

          {/* Card de Material 2 */}
          <div className="material-item-card" style={{ 
            background: 'rgba(255, 255, 255, 0.05)', 
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderLeft: '4px solid #e63946',
            borderRadius: '12px',
            padding: '20px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div>
              <h4 style={{ margin: '0 0 5px 0', color: '#fff' }}>Material de Apoio Principal</h4>
              <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)' }}>PDF • 12MB • Slides da Aula</span>
            </div>
            <button style={{ 
              background: 'transparent', 
              border: '1px solid #e63946', 
              color: '#e63946', 
              padding: '8px 25px', 
              borderRadius: '20px',
              fontSize: '0.75rem',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              cursor: 'pointer'
            }}>Baixar</button>
          </div>

        </div>
      </section>
    </div>
  );
};

export default PaginaMateria;