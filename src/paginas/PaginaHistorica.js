import React from 'react';
import { useLogicaHistorica } from '../logica/logicaHistorica';
import TarjetaGrafico, { GraficoECharts } from '../componentes/TarjetaGrafico';
import { ComponenteCargando, ComponenteError } from '../componentes/ComponentesEstado';
import { obtenerOpcionesHistoricas } from '../utilidades/opcionesGraficos';
import '../estilos/paginas.css';

const PaginaHistorica = () => {
  const {
    datos,
    cargando,
    error,
    paisSeleccionado,
    diasSeleccionados,
    paises,
    cambiarPais,
    cambiarDias,
    obtenerNombreDisplay,
    actualizar
  } = useLogicaHistorica();

  return (
    <div className="container">
      <h1 className="page-title">Datos Históricos COVID-19</h1>

      <div className="card filters-card">
        <div className="card-header">Filtros</div>
        <div className="card-body">
          <div className="filters-container">
            <div className="filter-group">
              <label className="filter-label">País/Región:</label>
              <select 
                className="filter-select"
                value={paisSeleccionado} 
                onChange={(e) => cambiarPais(e.target.value)}
              >
                {paises.map(pais => (
                  <option key={pais} value={pais}>
                    {pais === 'global' ? 'Mundial' : pais}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="filter-group">
              <label className="filter-label">Período:</label>
              <select 
                className="filter-select"
                value={diasSeleccionados} 
                onChange={(e) => cambiarDias(Number(e.target.value))}
              >
                <option value={30}>Últimos 30 días</option>
                <option value={90}>Últimos 90 días</option>
                <option value={180}>Últimos 6 meses</option>
                <option value={365}>Último año</option>
                <option value="all">Todo el período</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {cargando && <ComponenteCargando mensaje="Cargando datos históricos..." />}
      {error && <ComponenteError mensaje={error} alReintentar={actualizar} />}

      {datos && !cargando && (
        <div className="card">
          <div className="card-header">
            Evolución {obtenerNombreDisplay()}
            {diasSeleccionados !== 'all' && ` - Últimos ${diasSeleccionados} días`}
          </div>
          <div className="card-body">
            <TarjetaGrafico>
              <GraficoECharts 
                opciones={obtenerOpcionesHistoricas(datos, `COVID-19 - ${obtenerNombreDisplay()}`)}
                altura="500px"
              />
            </TarjetaGrafico>
          </div>
        </div>
      )}

      <div className="card info-card">
        <div className="card-header">Información</div>
        <div className="card-body">
          <div className="info-section">
            <p>
              <strong>Datos históricos COVID-19</strong> - Los datos se obtienen de fuentes oficiales 
              y se actualizan diariamente. Puedes seleccionar diferentes países y períodos de tiempo 
              para analizar la evolución de la pandemia.
            </p>
            <br />
            <p>
              <strong>Fuentes:</strong> Johns Hopkins CSSE, Worldometers, OMS y departamentos 
              de salud nacionales.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaginaHistorica;