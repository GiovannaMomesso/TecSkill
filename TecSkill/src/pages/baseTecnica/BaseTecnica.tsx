// src/pages/baseTecnica/BaseTecnica.tsx
import { Link } from 'react-router-dom';
import '../../App.css';
import './BaseTecnica.css';

const BaseTecnica = () => {
  const materias = [
    // VERMELHAS
    ...["Sistemas Embarcados", "Programação Web", "IPSSI", "PAM", "QTS", "Banco de Dados", "Desenvolvimento de Sistemas", "PA", "PTIC", "SE IoT", "ECO"].map(n => ({ nome: n, cor: "vermelho" })),
    
    // ROXAS
    ...["NJRD", "Game Art", "OSA", "ADJD", "CPRT", "POO", "LP", "MO 3D", "DJW", "ANI3D", "TLBD", "MJD"].map(n => ({ nome: n, cor: "roxo" })),
    
    // AZUIS
    ...["EACHSA", "PIC", "CAAPI", "RTM", "IPI", "EALT", "LMIS", "RLPI", "RLPA", "PIR", "EVADI", "EAMRDI", "CPDI", "PEE", "ERGO", "EAMRD"].map(n => ({ nome: n, cor: "azul" })),
    
    // AMARELAS (Novas)
    ...["AFO", "EEM", "APS", "ARH", "TIA", "PLE", "PORDP", "EAP", "DMIN", "CPOC", "PORA"].map(n => ({ nome: n, cor: "amarelo" }))
  ];

  return (
    <div className="glass-section" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
      <span className="badge">Profissionalizante</span>
      <h2>Base Técnica e Tecnológica</h2>
      <p>Clique na disciplina para acessar os materiais.</p>

      <div className="materias-grid">
        {materias.map((materia, index) => (
          <Link 
            key={index} 
            to={`/materia/${materia.nome.toLowerCase().replace(/\s+/g, '-')}`} 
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

export default BaseTecnica;