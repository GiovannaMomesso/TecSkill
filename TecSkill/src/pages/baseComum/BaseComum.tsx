// src/pages/baseComum/BaseComum.tsx
import { Link } from 'react-router-dom';
import { infoBaseComum } from '../../data/BaseComumData';
import './BaseComum.css';

const BaseComum = () => {
  // Pegamos as chaves do nosso "BD" específico
  const idsMaterias = Object.keys(infoBaseComum);

  return (
    <div className="glass-section comum-container">
      <span className="badge">Ensino Médio</span>
      <h2>Base Comum Curricular</h2>
      <p>Acesse os materiais das disciplinas da base comum.</p>
      
      <div className="comum-grid">
        {idsMaterias.map((id) => (
          <Link key={id} to={`/materia-comum/${id}`} className="card-comum">
            <h4>{infoBaseComum[id].titulo.split(' - ')[0]}</h4>
            <small style={{display: 'block', marginTop: '10px', color: '#e63946'}}>Ver Conteúdo</small>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default BaseComum;