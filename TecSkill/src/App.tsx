// src/App.tsx
import { Routes, Route } from 'react-router-dom';
import Layout from './componentes/layout/Layout';
import Home from './pages/home/Home';
import BaseComum from './pages/baseComum/BaseComum';
import BaseTecnica from './pages/baseTecnica/BaseTecnica';
import Eventos from './pages/eventos/Eventos';

// 1. Importar a nova página modelo (vamos criar ela no próximo passo)
import PaginaMateria from './pages/paginaMateria/PaginaMateria';

function App() {
  return (
    <Routes>
      {/* O Route do Layout abraça os outros */}
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        
        {/* Rotas fixas */}
        <Route path="base-comum" element={<BaseComum />} />
        <Route path="base-tecnica" element={<BaseTecnica />} />
        <Route path="eventos" element={<Eventos />} />

        {/* 2. ROTA CORINGA (:id) 
            Isso diz ao React: "Qualquer coisa que vier depois de materia/, 
            abra a PaginaMateria e me diga qual era o nome" */}
        <Route path="materia/:id" element={<PaginaMateria />} />
      </Route>
    </Routes>
  );
}

export default App;