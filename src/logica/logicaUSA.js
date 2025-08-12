import { useState, useEffect } from 'react';
import { apiCovid } from '../servicios/apiCovid';

export const useLogicaUSA = () => {
  const [estado, setEstado] = useState({
    usa: null,
    estados: [],
    cargando: true,
    error: null
  });

  const cargarDatosUSA = async () => {
    setEstado(prev => ({ ...prev, cargando: true, error: null }));
    
    try {
      const [paisesRes, estadosRes] = await Promise.all([
        apiCovid.obtenerPaises(),
        apiCovid.obtenerEstadosUSA()
      ]);

      const datosUSA = paisesRes.data.find(pais => pais.country === 'USA');

      setEstado({
        usa: datosUSA,
        estados: estadosRes.data,
        cargando: false,
        error: null
      });
    } catch (error) {
      setEstado(prev => ({
        ...prev,
        cargando: false,
        error: 'Error cargando datos de USA'
      }));
    }
  };

  const obtenerTopEstados = (cantidad = 15) => {
    return estado.estados.slice(0, cantidad);
  };

  const obtenerEstadosParaGrafico = (cantidad = 10) => {
    return estado.estados.slice(0, cantidad).map(estado => ({
      name: estado.state,
      value: estado.cases
    }));
  };

  useEffect(() => {
    cargarDatosUSA();
  }, []);

  return {
    ...estado,
    actualizar: cargarDatosUSA,
    obtenerTopEstados,
    obtenerEstadosParaGrafico
  };
};