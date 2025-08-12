// logica/logicaHistorica.js
import { useState, useEffect } from 'react';
import { apiCovid } from '../servicios/apiCovid';

export const useLogicaHistorica = () => {
  const [estado, setEstado] = useState({
    datos: null,
    cargando: true,
    error: null,
    paisSeleccionado: 'global',
    diasSeleccionados: 90
  });

  const paises = [
    'global', 'USA', 'Brazil', 'Russia', 'France', 'Turkey', 
    'UK', 'Italy', 'Spain', 'Germany', 'Poland', 'Iran',
    'Ukraine', 'Netherlands', 'Czechia', 'Chile', 'Iraq', 
    'Bangladesh', 'Belgium', 'Malaysia', 'Israel'
  ];

  const cargarDatosHistoricos = async (pais, dias) => {
    setEstado(prev => ({ ...prev, cargando: true, error: null }));
    
    try {
      let respuesta;
      if (pais === 'global') {
        respuesta = await apiCovid.obtenerHistorico(dias);
      } else {
        respuesta = await apiCovid.obtenerHistoricoPais(pais, dias);
      }

      setEstado(prev => ({
        ...prev,
        datos: respuesta.data,
        cargando: false,
        error: null
      }));
    } catch (error) {
      setEstado(prev => ({
        ...prev,
        cargando: false,
        error: 'Error cargando datos históricos'
      }));
    }
  };

  const cambiarPais = (pais) => {
    setEstado(prev => ({ ...prev, paisSeleccionado: pais }));
  };

  const cambiarDias = (dias) => {
    setEstado(prev => ({ ...prev, diasSeleccionados: dias }));
  };

  const obtenerNombreDisplay = () => {
    return estado.paisSeleccionado === 'global' ? 'Mundial' : estado.paisSeleccionado;
  };

  useEffect(() => {
    cargarDatosHistoricos(estado.paisSeleccionado, estado.diasSeleccionados);
  }, [estado.paisSeleccionado, estado.diasSeleccionados]);

  return {
    ...estado,
    paises,
    cambiarPais,
    cambiarDias,
    obtenerNombreDisplay,
    actualizar: () => cargarDatosHistoricos(estado.paisSeleccionado, estado.diasSeleccionados)
  };
};