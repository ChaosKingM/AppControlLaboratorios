import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store'
import api from './api';

export const probarClienteHTTP = async (email='',password='') => {
  try {
    // JWT Doble que viaja en el camino
    //await AsyncStorage.setItem('user_token', 'jwt_usuario_falso_777');
    const login = await api.post('/api/auth/login', {
      email: email,
      password: password
    });
    console.log(login.data.user);
    //await SecureStore.setItemAsync('user_token', login.data.token);

    await AsyncStorage.setItem('user_data', JSON.stringify(login.data.user))

  } catch (error) {
    console.log(error)
  }
};