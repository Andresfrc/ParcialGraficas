
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navegacion from './componentes/Navegacion';
import PaginaMundial from './paginas/PaginaMundial';
import PaginaUSA from './paginas/PaginaUSA';
import PaginaHistorica from './paginas/PaginaHistorica';
import './estilos/global.css';
import './estilos/navegacion.css';
import './estilos/componentes.css';
import './estilos/paginas.css';
import './estilos/graficos.css';


function App() {
  return (
    <Router>
      <div className="App">
        <Navegacion />
        <Routes>
          <Route path="/" element={<PaginaMundial />} />
          <Route path="/usa" element={<PaginaUSA />} />
          <Route path="/historico" element={<PaginaHistorica />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;