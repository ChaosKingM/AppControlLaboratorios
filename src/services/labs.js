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

export const createComputer = async ({
  numeroInventario,
  laboratorio,
  especificaciones,
  perifericosIncluidos = [],
}) => {
  try {
    const response = await api.post('/api/labs/computers', {
      numeroInventario,
      laboratorio,
      especificaciones,
      perifericosIncluidos,
    });
    return response.data;
  } catch (error) {
    throw parseApiError(error, 'No se pudo registrar la computadora.');
  }
};

export const createEquipment = async ({
  tipo,
  numeroSerie,
  laboratorio,
  descripcion = '',
}) => {
  try {
    const payload = { tipo, numeroSerie, laboratorio };
    if (descripcion.trim()) {
      payload.descripcion = descripcion.trim();
    }
    const response = await api.post('/api/labs/equipment', payload);
    return response.data;
  } catch (error) {
    throw parseApiError(error, 'No se pudo registrar el periférico.');
  }
};

export const updateComputer = async (
  computerId,
  { laboratorio, especificaciones, perifericosIncluidos, estatus } = {}
) => {
  try {
    const payload = {};
    if (laboratorio !== undefined) payload.laboratorio = laboratorio;
    if (especificaciones !== undefined) payload.especificaciones = especificaciones;
    if (perifericosIncluidos !== undefined) payload.perifericosIncluidos = perifericosIncluidos;
    if (estatus !== undefined) payload.estatus = estatus;

    const response = await api.patch(`/api/labs/computers/${computerId}`, payload);
    return response.data;
  } catch (error) {
    throw parseApiError(error, 'No se pudo actualizar la computadora.');
  }
};

export const getEquipment = async ({ laboratorio = '', tipo = '', estatus = '' } = {}) => {
  try {
    const params = {};
    if (laboratorio) params.laboratorio = laboratorio;
    if (tipo) params.tipo = tipo;
    if (estatus) params.estatus = estatus;

    const response = await api.get('/api/labs/equipment', { params });
    return Array.isArray(response.data) ? response.data : [];
  } catch (error) {
    throw parseApiError(error, 'No pudimos cargar los periféricos. Intenta de nuevo.');
  }
};

export const updateEquipment = async (
  equipmentId,
  { tipo, numeroSerie, laboratorio, descripcion, estatus } = {}
) => {
  try {
    const payload = {};
    if (tipo !== undefined) payload.tipo = tipo;
    if (numeroSerie !== undefined) payload.numeroSerie = numeroSerie;
    if (laboratorio !== undefined) payload.laboratorio = laboratorio;
    if (descripcion !== undefined) payload.descripcion = descripcion;
    if (estatus !== undefined) payload.estatus = estatus;

    const response = await api.patch(`/api/labs/equipment/${equipmentId}`, payload);
    return response.data;
  } catch (error) {
    throw parseApiError(error, 'No se pudo actualizar el periférico.');
  }
};
