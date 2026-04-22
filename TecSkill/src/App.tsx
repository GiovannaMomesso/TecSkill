import { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import './App.css';
import logoHorizontal from './assets/LogoLetras.png';

// --- COMPONENTE DA PÁGINA INICIAL ---
// Coloquei o seu conteúdo original aqui para o App.tsx não virar uma bagunça
const Home = () => (
  <>
    <section className="glass-section">
      <div className="image-container">
        <img src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=600" alt="Tech 1" />
      </div>
      <div className="text-container">
        <span className="badge">Inovação</span>
        <h2>Potencialize seu aprendizado técnico</h2>
        <p>
          O TecSkill foi desenhado para ser o elo entre a teoria da sala de aula e a prática que o mercado exige.
        </p>
        <button className="btn-primary">Saiba mais</button>
      </div>
    </section>

    <section className="glass-section reverse">
      <div className="image-container">
        <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=600" alt="Tech 2" />
      </div>
      <div className="text-container">
        <span className="badge">Comunidade</span>
        <h2>Conecte-se com o futuro</h2>
        <p>
          Participe de eventos, compartilhe projetos e construa um networking sólido desde o primeiro semestre.
        </p>
        <button className="btn-outline">Ver Eventos</button>
      </div>
    </section>
  </>
);

// --- COMPONENTES DE EXEMPLO PARA AS OUTRAS PÁGINAS ---
const Materias = () => (
  <div style={{ padding: '20px' }}>
    <h2>📚 Nossas Matérias</h2>
    <p>Aqui você encontrará a base comum e técnica.</p>
  </div>
);

const Eventos = () => (
  <div style={{ padding: '20px' }}>
    <h2>📅 Próximos Eventos</h2>
    <p>Fique por dentro de tudo o que acontece no TecSkill.</p>
  </div>
);

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <div className="app-container">
      {/* --- NAVBAR --- */}
      <nav className="navbar">
        <div className="nav-left">
          <Link to="/">
            <img src={logoHorizontal} alt="TecSkill" className="logo-nav" />
          </Link>
        </div>

        <div className="nav-right">
          <div className="search-box">
            <input type="text" placeholder="Pesquisar..." />
            <button className="search-btn">🔍</button>
          </div>
          
          <button className="menu-trigger" onClick={() => setIsSidebarOpen(true)}>
            <div className="bar"></div>
            <div className="bar short"></div>
            <div className="bar"></div>
          </button>
        </div>
      </nav>

      {/* --- SIDEBAR --- */}
      <aside className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <button className="close-sidebar" onClick={closeSidebar}>&times;</button>
        
        <div className="sidebar-header">
          <h3>Menu</h3>
        </div>

        <nav className="sidebar-nav">
          <Link to="/" className="nav-item" onClick={closeSidebar}>Home</Link>
          
          <div className="nav-group">
            <span className="group-title">Matérias</span>
            <div className="group-items">
              <Link to="/materias" onClick={closeSidebar}>Base Comum</Link>
              <Link to="/materias" onClick={closeSidebar}>Base Técnica</Link>
            </div>
          </div>
          
          <Link to="/eventos" className="nav-item" onClick={closeSidebar}>Eventos</Link>
        </nav>
      </aside>

      {/* Overlay */}
      {isSidebarOpen && <div className="blur-overlay" onClick={closeSidebar}></div>}

      {/* --- CONTEÚDO DINÂMICO (ROTAS) --- */}
      <main className="content-wrapper">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/materias" element={<Materias />} />
          <Route path="/eventos" element={<Eventos />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;