import React from 'react';
import { useLogicaMundial } from '../logica/logicaMundial';
import TarjetaGrafico, { GraficoECharts } from '../componentes/TarjetaGrafico';
import { ComponenteCargando, ComponenteError } from '../componentes/ComponentesEstado';
import { obtenerOpcionesPaisesBarras, obtenerOpcionesCircular, obtenerOpcionesHistoricas } from '../utilidades/opcionesGraficos';
import '../estilos/paginas.css';

const PaginaMundial = () => {
  const { 
    historico,
    cargando, 
    error, 
    actualizar,
    obtenerTopPaises,
    obtenerDatosContinentes 
  } = useLogicaMundial();

  if (cargando) return <ComponenteCargando mensaje="Cargando datos mundiales..." />;
  if (error) return <ComponenteError mensaje={error} alReintentar={actualizar} />;

  return (
    <div className="container">
      <h1 className="page-title">Datos Mundiales COVID-19</h1>

      

      <div className="charts-grid">
        <TarjetaGrafico titulo="Top 10 Países por Casos">
          <GraficoECharts 
            opciones={obtenerOpcionesPaisesBarras(obtenerTopPaises(10), 'Top 10 Países por Casos')}
            altura="350px"
          />
        </TarjetaGrafico>

        <TarjetaGrafico titulo="Casos por Continente">
          <GraficoECharts 
            opciones={obtenerOpcionesCircular(obtenerDatosContinentes(), 'Casos por Continente')}
            altura="350px"
          />
        </TarjetaGrafico>
      </div>

      {historico && (
        <div className="card">
          <div className="card-header">Evolución Global (Últimos 30 días)</div>
          <div className="card-body">
            <div className="chart-container">
              <GraficoECharts 
                opciones={obtenerOpcionesHistoricas(historico, 'Evolución COVID-19 Mundial')}
                altura="400px"
              />
            </div>
          </div>
        </div>
      )}

      <div className="card info-card">
        <div className="card-header">Información</div>
        <div className="card-body">
          <div className="info-grid">
            <div className="info-section">
              <h4>Fuentes de Datos</h4>
              <ul>
                <li>Disease.sh API</li>
              </ul>
            </div>
            <div className="info-section">
              <h4>Actualización</h4>
              <p>Los datos se actualizan automáticamente cada hora desde las fuentes oficiales.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaginaMundial;