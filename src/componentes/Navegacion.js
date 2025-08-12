// componentes/Navegacion.js
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../estilos/navegacion.css';

const Navegacion = () => {
  const ubicacion = useLocation();
  
  const esActivo = (ruta) => ubicacion.pathname === ruta;

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-brand">COVID-19 Dashboard</Link>
        <div className="nav-links">
          <Link 
            to="/" 
            className={`nav-link ${esActivo('/') ? 'active' : ''}`}
          >
            Mundial
          </Link>
          <Link 
            to="/usa" 
            className={`nav-link ${esActivo('/usa') ? 'active' : ''}`}
          >
            USA
          </Link>
          <Link 
            to="/historico" 
            className={`nav-link ${esActivo('/historico') ? 'active' : ''}`}
          >
            Histórico
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navegacion;