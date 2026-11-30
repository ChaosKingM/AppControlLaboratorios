import api from './api';
import { parseApiError } from './auth';

//Obtener computadoras
export const getComputers = async ({ laboratorio = '', estatus = '', search = '' } = {}) => {
  try {
    const params = {};
    //Parametros que buscamos especialmente y que traemos desde el frontend como props
    if (laboratorio) params.laboratorio = laboratorio;
    if (estatus) params.estatus = estatus;
    if (search.trim()) params.search = search.trim();

    //URL del get para las computadoras y el return en un array
    const response = await api.get('/api/labs/computers', { params });
    return Array.isArray(response.data) ? response.data : [];
  } catch (error) {
    throw parseApiError(
      error,
      'No pudimos cargar las estaciones. Revisa tu conexión a internet e intenta de nuevo.'
    );
  }
};

export const getLaboratories = async () => {
  try {
    //Endpoint para traer las computadoras
    const response = await api.get('/api/labs/computers/labs');
    return Array.isArray(response.data) ? response.data : [];
  } catch (error) {
    throw parseApiError(error, 'No se pudieron cargar los laboratorios.');
  }
};

//Endpoint para traer la computadora en especifico para obtener información a detalle
export const getComputerById = async (computerId) => {
  try {
    const response = await api.get(`/api/labs/computers/${computerId}`);
    return response.data;
  } catch (error) {
    throw parseApiError(error, 'No se pudo consultar el detalle del equipo.');
  }
};

export const getActiveAssignments = async ({ laboratorio = '' } = {}) => {
  try {
    //Buscando en especial el que tenga el estatus de asignado y si hay laboratorio se le asigna
    const params = { estatus: 'ASIGNADA' };
    if (laboratorio) params.laboratorio = laboratorio;

    const response = await api.get('/api/labs/assignments', { params });
    return Array.isArray(response.data) ? response.data : [];
  } catch (error) {
    throw parseApiError(error, 'No se pudieron consultar las sesiones activas.');
  }
};

export const assignComputer = async ({ computerId, materia, horasUso }) => {
  try {
    //Asignación de computadora
    const response = await api.post('/api/labs/assignments', {
      computerId,
      materia,
      horasUso,
    });
    return response.data;
  } catch (error) {
    throw parseApiError(error, 'No se pudo asignar el equipo.');
  }
};

export const releaseAssignment = async (
  assignmentId,
  { reporteFalla = false, descripcionFalla = '' } = {}
) => {
  try {
    //Liberar computadora que se estaba asignada
    const response = await api.patch(`/api/labs/assignments/${assignmentId}/release`, {
      reporteFalla,
      descripcionFalla,
    });
    return response.data;
  } catch (error) {
    throw parseApiError(error, 'No se pudo liberar el equipo.');
  }
};
