import { useState, useEffect } from 'react';
import { apiCovid } from '../servicios/apiCovid.js'

export const useLogicaMundial = () => {
  const [estado, setEstado] = useState({
    global: null,
    paises: [],
    continentes: [],
    historico: null,
    cargando: true,
    error: null
  });

  const cargarDatos = async () => {
    setEstado(prev => ({ ...prev, cargando: true, error: null }));
    
    try {
      const [globalRes, paisesRes, continentesRes, historicoRes] = await Promise.all([
        apiCovid.obtenerGlobal(),
        apiCovid.obtenerPaises(),
        apiCovid.obtenerContinentes(),
        apiCovid.obtenerHistorico(365)
      ]);

      setEstado({
        global: globalRes.data,
        paises: paisesRes.data,
        continentes: continentesRes.data,
        historico: historicoRes.data,
        cargando: false,
        error: null
      });
    } catch (error) {
      setEstado(prev => ({
        ...prev,
        cargando: false,
        error: 'Error cargando datos mundiales'
      }));
    }
  };

  const obtenerTopPaises = (cantidad = 10) => {
    return estado.paises.slice(0, cantidad);
  };

  const obtenerDatosContinentes = () => {
    return estado.continentes.map(continente => ({
      name: continente.continent,
      value: continente.cases
    }));
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  return {
    ...estado,
    actualizar: cargarDatos,
    obtenerTopPaises,
    obtenerDatosContinentes
  };
};