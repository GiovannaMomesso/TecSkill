// src/App.tsx
import { Routes, Route } from 'react-router-dom';
import Layout from './componentes/layout/Layout';
import Home from './pages/home/Home';
import BaseComum from './pages/baseComum/BaseComum';
import BaseTecnica from './pages/baseTecnica/BaseTecnica';
import Eventos from './pages/eventos/Eventos';

// Importação das páginas dinâmicas
import PaginaMateria from './pages/paginaMateria/PaginaMateria';
import PaginaMateriaComum from './componentes/MateriaBaseComum/PaginaMateria';
import PaginaEvento from './componentes/PaginaEvento/PaginaEvento';

function App() {
  return (
    <Routes>
      {/* O Route do Layout abraça os outros para manter a Navbar/Sidebar fixa */}
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        
        {/* Rotas das Listagens */}
        <Route path="base-comum" element={<BaseComum />} />
        <Route path="base-tecnica" element={<BaseTecnica />} />
        <Route path="eventos" element={<Eventos />} />

        {/* Rota para as Matérias da Base Técnica */}
        <Route path="materia/:id" element={<PaginaMateria />} />

        {/* Rota para as Matérias da Base Comum */}
        <Route path="materia-comum/:id" element={<PaginaMateriaComum />} />

        {/* Rota para os Detalhes do Evento */}
        <Route path="evento/:id" element={<PaginaEvento />} />
      </Route> {/* <-- Aqui estava o erro, agora está fechando certinho o Route do Layout */}
    </Routes>
  );
}

export default App;