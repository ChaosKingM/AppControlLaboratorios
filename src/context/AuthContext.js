import { useState, useEffect, createContext, useContext } from "react";
import * as SecureStore from 'expo-secure-store';
import api from '../services/api';
import AsyncStorage from "@react-native-async-storage/async-storage";

const AuthContext = createContext(null);

export function AuthProvider({children}) {
    const [isLoading, setIsLoading] = useState(true);
    const [user, setUser] = useState(null)

    useEffect(() => {
        const checkSession = async () => {
            try {
                const token = await SecureStore.getItemAsync('user_token')
                
                if(!token) {
                    console.log("No hay token")
                } else {
                    const response = await api.get('/api/auth/me')
                    console.log(response.data.user)
                    setUser(response.data.user)
                }
            } catch (error) {
                console.log(error)
            } finally {
                setIsLoading(false)
            }
        };
        
        checkSession()
    }, [])
    
    const logout = async () => {
        await SecureStore.deleteItemAsync('user_token');
        await AsyncStorage.clear();
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ isLoading, user, setUser, logout}}>
            {children}
        </AuthContext.Provider>
    );
}


export function useAuth() {
    const context = useContext(AuthContext);
    if(!context) {
      throw new Error('useAuth debe usarse dentro de un AuthProvider');  
    }
    return context
}