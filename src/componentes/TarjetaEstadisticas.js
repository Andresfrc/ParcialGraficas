// componentes/TarjetaEstadisticas.js
import React from 'react';
import { formatearNumero } from '../utilidades/opcionesGraficos';
import '../estilos/componentes.css';

const TarjetaEstadisticas = ({ datos, titulo }) => {
  if (!datos) return null;

  return (
    <div className="card">
      <div className="card-header">{titulo}</div>
      <div className="card-body">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number stat-cases">
              {formatearNumero(datos.cases)}
            </div>
            <div className="stat-label">Casos Totales</div>
          </div>
          <div className="stat-card">
            <div className="stat-number stat-deaths">
              {formatearNumero(datos.deaths)}
            </div>
            <div className="stat-label">Fallecimientos</div>
          </div>
          <div className="stat-card">
            <div className="stat-number stat-recovered">
              {formatearNumero(datos.recovered)}
            </div>
            <div className="stat-label">Recuperados</div>
          </div>
          <div className="stat-card">
            <div className="stat-number stat-active">
              {formatearNumero(datos.active)}
            </div>
            <div className="stat-label">Casos Activos</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TarjetaEstadisticas;