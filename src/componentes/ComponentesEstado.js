
import React from 'react';
import '../estilos/componentes.css';

export const ComponenteCargando = ({ mensaje = "Cargando datos..." }) => {
  return (
    <div className="loading-container">
      <div className="loading-spinner"></div>
      <span className="loading-text">{mensaje}</span>
    </div>
  );
};

export const ComponenteError = ({ mensaje, alReintentar }) => {
  return (
    <div className="error-container">
      {mensaje}
      {alReintentar && (
        <button className="error-button" onClick={alReintentar}>
          Reintentar
        </button>
      )}
    </div>
  );
};