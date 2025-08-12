
import axios from 'axios';

const BASE_URL = 'https://disease.sh/v3/covid-19';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000
});

export const apiCovid = {
  // Datos globales
  obtenerGlobal: () => api.get('/all'),
  
  // Todos los países
  obtenerPaises: () => api.get('/countries'),
  
  // Estados de USA
  obtenerEstadosUSA: () => api.get('/states'),
  
  // Datos históricos globales
  obtenerHistorico: (dias = 30) => api.get(`/historical/all?lastdays=${dias}`),
  
  // Datos históricos por país
  obtenerHistoricoPais: (pais, dias = 30) => 
    api.get(`/historical/${pais}?lastdays=${dias}`),
  
  // Continentes
  obtenerContinentes: () => api.get('/continents')
};

export default apiCovid;