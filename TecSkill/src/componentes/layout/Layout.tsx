// src/components/Layout.tsx
import { useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import logoHorizontal from '../../assets/LogoLetras.png';
import './Layout.css'; 

const Layout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="nav-left">
          <Link to="/"><img src={logoHorizontal} alt="TecSkill" className="logo-nav" /></Link>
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

      <aside className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <button className="close-sidebar" onClick={closeSidebar}>&times;</button>
        <nav className="sidebar-nav">
          <Link to="/" className="nav-item" onClick={closeSidebar}>Home</Link>
          
          {/* AQUI ESTÁ O GRUPO COM NEGRITO */}
          <div className="sidebar-group">
            <p className="group-title">Conteúdo</p>
            <div className="group-items">
              <Link to="/base-comum" onClick={closeSidebar}>Base Comum</Link>
              <Link to="/base-tecnica" onClick={closeSidebar}>Base Técnica</Link>
            </div>
          </div>

          <Link to="/eventos" className="nav-item" onClick={closeSidebar}>Eventos</Link>
        </nav>
      </aside>

      {isSidebarOpen && <div className="blur-overlay" onClick={closeSidebar}></div>}

      <main className="content-wrapper">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;