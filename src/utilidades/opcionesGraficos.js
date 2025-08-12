

export const formatearNumero = (num) => {
  return new Intl.NumberFormat('es-ES').format(num || 0);
};

export const obtenerOpcionesHistoricas = (datos, titulo) => {
  if (!datos || !datos.cases) return {};

  const fechas = Object.keys(datos.cases);
  const casos = Object.values(datos.cases);
  const muertes = Object.values(datos.deaths || {});
  const recuperados = Object.values(datos.recovered || {});

  return {
    title: { text: titulo, left: 'center' },
    tooltip: { trigger: 'axis' },
    legend: { data: ['Casos', 'Muertes', 'Recuperados'], top: 30 },
    xAxis: {
      type: 'category',
      data: fechas.slice(-30).map(fecha => new Date(fecha).toLocaleDateString())
    },
    yAxis: { type: 'value' },
    series: [
      { 
        name: 'Casos', 
        type: 'line', 
        data: casos.slice(-30), 
        smooth: true, 
        itemStyle: { color: '#ff6b6b' } 
      },
      { 
        name: 'Muertes', 
        type: 'line', 
        data: muertes.slice(-30), 
        smooth: true, 
        itemStyle: { color: '#333' } 
      },
      { 
        name: 'Recuperados', 
        type: 'line', 
        data: recuperados.slice(-30), 
        smooth: true, 
        itemStyle: { color: '#51cf66' } 
      }
    ]
  };
};

export const obtenerOpcionesPaisesBarras = (paises, titulo) => {
  if (!paises || !Array.isArray(paises) || paises.length === 0) return {};
  
  const top10 = paises.slice(0, 10);
  return {
    title: { text: titulo, left: 'center' },
    tooltip: { trigger: 'axis' },
    xAxis: {
      type: 'category',
      data: top10.map(p => p.country),
      axisLabel: { rotate: 45 }
    },
    yAxis: { type: 'value' },
    series: [{
      type: 'bar',
      data: top10.map(p => p.cases),
      itemStyle: { color: '#667eea' }
    }]
  };
};

export const obtenerOpcionesCircular = (datos, titulo) => {
  if (!datos || !Array.isArray(datos) || datos.length === 0) return {};
  
  return {
    title: { text: titulo, left: 'center' },
    tooltip: { trigger: 'item', formatter: '{a} <br/>{b}: {c} ({d}%)' },
    legend: { orient: 'vertical', left: 'left' },
    series: [{
      name: 'Casos',
      type: 'pie',
      radius: '50%',
      data: datos.map(item => ({
        name: item.name || item.continent || item.state,
        value: item.value || item.cases || 0
      }))
    }]
  };
};