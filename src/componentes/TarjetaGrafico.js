// componentes/TarjetaGrafico.js
import React from 'react';
import ReactECharts from 'echarts-for-react';
import '../estilos/componentes.css';

const TarjetaGrafico = ({ titulo, children, className = "" }) => {
  return (
    <div className={`chart-container ${className}`}>
      {titulo && <h3 className="chart-title">{titulo}</h3>}
      {children}
    </div>
  );
};

export const GraficoECharts = ({ opciones, altura = "100%" }) => {
  return (
    <ReactECharts 
      option={opciones}
      style={{ height: altura, width: '100%' }}
      opts={{ renderer: 'canvas' }}
    />
  );
};

export default TarjetaGrafico;