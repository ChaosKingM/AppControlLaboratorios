import api from './api';
import { parseApiError } from './auth';

export const getUsers = async ({ search = '', rol = '', activo = '' } = {}) => {
  try {
    const params = {};
    if (search.trim()) params.search = search.trim();
    if (rol) params.rol = rol;
    if (activo !== '') params.activo = String(activo);

    const response = await api.get('/api/users', { params });
    return Array.isArray(response.data) ? response.data : [];
  } catch (error) {
    throw parseApiError(error, 'No pudimos cargar los usuarios. Intenta de nuevo.');
  }
};

export const getUserById = async (userId) => {
  try {
    const response = await api.get(`/api/users/${userId}`);
    return response.data;
  } catch (error) {
    throw parseApiError(error, 'No se pudo consultar el detalle del usuario.');
  }
};

export const updateUserRole = async (userId, rol) => {
  try {
    const response = await api.patch(`/api/users/${userId}/role`, { rol });
    return response.data;
  } catch (error) {
    throw parseApiError(error, 'No se pudo actualizar el rol del usuario.');
  }
};

export const updateUserStatus = async (userId, activo) => {
  try {
    const response = await api.patch(`/api/users/${userId}/status`, { activo });
    return response.data;
  } catch (error) {
    throw parseApiError(error, 'No se pudo actualizar el estatus del usuario.');
  }
};
