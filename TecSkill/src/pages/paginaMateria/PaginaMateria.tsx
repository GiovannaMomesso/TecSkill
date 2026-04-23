// src/pages/paginaMateria/PaginaMateria.tsx
import { useParams, Link } from 'react-router-dom';
import { infoMaterias } from '../../data/MateriasData';
import '../../App.css';
import '../eventos/Eventos.css';
import './PaginaMateria.css'; // Importando o CSS novo

const PaginaMateria = () => {
  const { id } = useParams();

  const dados = infoMaterias[id || ""] || {
    titulo: id?.replace(/-/g, ' ').toUpperCase(),
    desc: "O conteúdo desta disciplina está sendo preparado pela coordenação. Em breve teremos apostilas e exercícios disponíveis.",
    cor: "var(--accent)"
  };

  return (
    <div 
      className="glass-section materia-container" 
      style={{ borderLeft: `6px solid ${dados.cor}` }}
    >
      {/* Botão de Voltar Estilizado */}
      <Link to="/base-tecnica" className="btn-voltar">
        <span>←</span> Voltar para Matérias
      </Link>
      
      <h1 className="materia-titulo">{dados.titulo}</h1>
      
      <p className="materia-desc">
        {dados.desc}
      </p>

      <div className="eventos-list secao-materiais">
        <h3>Materiais Disponíveis</h3>
        
        <div className="event-card">
          <div className="event-info">
            <h4>Plano de Ensino</h4>
            <small>PDF • 2MB • Semestre Atual</small>
          </div>
          <button className="btn-saiba">Visualizar</button>
        </div>

        <div className="event-card">
          <div className="event-info">
            <h4>Material de Apoio Principal</h4>
            <small>PDF • 12MB • Slides da Aula</small>
          </div>
          <button className="btn-saiba">Baixar</button>
        </div>
      </div>
    </div>
  );
};

export default PaginaMateria;