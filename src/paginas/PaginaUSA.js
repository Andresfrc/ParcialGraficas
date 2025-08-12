import React from 'react';
import { useLogicaUSA } from '../logica/logicaUSA';
import TarjetaEstadisticas from '../componentes/TarjetaEstadisticas';
import TarjetaGrafico, { GraficoECharts } from '../componentes/TarjetaGrafico';
import { ComponenteCargando, ComponenteError } from '../componentes/ComponentesEstado';
import { formatearNumero, obtenerOpcionesCircular } from '../utilidades/opcionesGraficos';
import '../estilos/paginas.css';

const PaginaUSA = () => {
  const { 
    usa, 
    cargando, 
    error, 
    actualizar,
    obtenerTopEstados,
    obtenerEstadosParaGrafico 
  } = useLogicaUSA();

  if (cargando) return <ComponenteCargando mensaje="Cargando datos de USA..." />;
  if (error) return <ComponenteError mensaje={error} alReintentar={actualizar} />;

  const opcionesBarrasEstados = {
    title: { text: 'Top 15 Estados por Casos', left: 'center' },
    tooltip: { trigger: 'axis' },
    xAxis: {
      type: 'category',
      data: obtenerTopEstados(15).map(e => e.state),
      axisLabel: { rotate: 45 }
    },
    yAxis: { type: 'value' },
    series: [{
      type: 'bar',
      data: obtenerTopEstados(15).map(e => e.cases),
      itemStyle: { color: '#1890ff' }
    }]
  };

  return (
    <div className="container">
      <h1 className="page-title">Estados Unidos - COVID-19</h1>

      <TarjetaEstadisticas datos={usa} titulo="Resumen Estados Unidos" />

      <div className="charts-grid">
        <TarjetaGrafico titulo="Top 15 Estados por Casos">
          <GraficoECharts 
            opciones={opcionesBarrasEstados}
            altura="350px"
          />
        </TarjetaGrafico>

        <TarjetaGrafico titulo="Top 10 Estados - Distribución">
          <GraficoECharts 
            opciones={obtenerOpcionesCircular(obtenerEstadosParaGrafico(10), 'Top 10 Estados - Distribución')}
            altura="350px"
          />
        </TarjetaGrafico>
      </div>

      <div className="card states-list">
        <div className="card-header">Estados - Datos Detallados</div>
        <div className="card-body">
          <div className="states-grid">
            {obtenerTopEstados(20).map((estado, indice) => (
              <div key={estado.state} className="state-item">
                <h4 className="state-title">
                  <span className="state-rank">#{indice + 1}</span>
                  {estado.state}
                </h4>
                <div className="state-stats">
                  <div>Casos: <strong>{formatearNumero(estado.cases)}</strong></div>
                  <div>Muertes: <strong>{formatearNumero(estado.deaths)}</strong></div>
                  <div>Activos: <strong>{formatearNumero(estado.active)}</strong></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaginaUSA;