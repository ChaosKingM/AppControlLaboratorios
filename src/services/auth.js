import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import api from './api';

const FIELD_MAP = {
  nombre: 'fullName',
  matricula: 'matricula',
  email: 'email',
  password: 'password',
};

export const parseApiError = (error, fallbackMessage = 'Ocurrió un error inesperado. Intenta de nuevo.') => {
  if (!error?.response) {
    if (error?.code === 'ECONNABORTED') {
      return {
        message: 'El servidor tardó demasiado en responder. Intenta de nuevo en unos segundos.',
        code: 'TIMEOUT',
        status: null,
        fieldErrors: {},
      };
    }

    return {
      message: 'No se pudo conectar con el servidor. Verifica tu conexión a internet.',
      code: 'NETWORK_ERROR',
      status: null,
      fieldErrors: {},
    };
  }

  const { status, data } = error.response;
  const fieldErrors = {};

  if (Array.isArray(data?.errors)) {
    for (const item of data.errors) {
      if (item?.campo && item?.mensaje) {
        const mappedField = FIELD_MAP[item.campo] || item.campo;
        fieldErrors[mappedField] = item.mensaje;
      }
    }
  }

  let defaultByStatus = fallbackMessage;
  if (status === 400) {
    defaultByStatus = 'Revisa los datos ingresados e intenta de nuevo.';
  } else if (status === 401) {
    defaultByStatus = 'Correo o contraseña incorrectos.';
  } else if (status === 403) {
    defaultByStatus = 'No tienes permisos para realizar esta acción.';
  } else if (status === 409) {
    defaultByStatus = 'Ya existe una cuenta registrada con ese correo o matrícula.';
  } else if (status === 429) {
    defaultByStatus = 'Demasiados intentos. Espera un momento e intenta de nuevo.';
  } else if (status >= 500) {
    defaultByStatus = 'El servidor presentó un problema. Intenta más tarde.';
  }

  return {
    message: data?.message || defaultByStatus,
    code: data?.code || null,
    status,
    fieldErrors,
  };
};

export const loginRequest = async (email = '', password = '') => {
  try {
    const response = await api.post('/api/auth/login', {
      email,
      password,
    });

    const { token, user } = response.data || {};

    if (!token || !user) {
      throw {
        message: 'Respuesta inválida del servidor al iniciar sesión.',
        code: 'INVALID_RESPONSE',
        status: response.status,
        fieldErrors: {},
      };
    }

    await SecureStore.setItemAsync('user_token', token);
    await AsyncStorage.setItem('user_data', JSON.stringify(user));

    return { token, user };
  } catch (error) {
    if (error?.fieldErrors !== undefined && error?.message) {
      throw error;
    }
    throw parseApiError(error, 'No se pudo iniciar sesión. Intenta de nuevo.');
  }
};

export const registerRequest = async ({ nombre, matricula, email, password }) => {
  try {
    const response = await api.post('/api/auth/register', {
      nombre,
      matricula,
      email,
      password,
    });

    return response.data;
  } catch (error) {
    throw parseApiError(error, 'No se pudo completar el registro. Intenta de nuevo.');
  }
};

export const Login = loginRequest;
