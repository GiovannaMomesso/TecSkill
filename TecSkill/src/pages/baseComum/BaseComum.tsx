// src/pages/baseComum/BaseComum.tsx
import { Link } from 'react-router-dom';
import '../../App.css';
import './BaseComum.css';

const BaseComum = () => {
  // Lista com todas as matérias unificadas no vermelho
  const materias = [
    "LPL", "Matemática", "Geografia", "Inglês", "Ciências da Natureza", 
    "Artes", "Biologia", "História", "Filosofia", "Química", "Física", 
    "EMAT", "EACNT", "Sociologia", "LPC", "Educação Física", "PDTCC"
  ].map(n => ({ nome: n, cor: "vermelho" }));

  return (
    <div className="glass-section" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
      <span className="badge">Ensino Médio</span>
      <h2>Base Comum Curricular</h2>
      <p>Clique na disciplina para acessar os materiais.</p>

      <div className="materias-grid">
        {materias.map((materia, index) => (
          <Link 
            key={index} 
            to={`/materia-comum/${materia.nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, '-')}`} 
            className={`materia-card ${materia.cor}`}
          >
            <h4>{materia.nome}</h4>
            <span>Acessar</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default BaseComum;