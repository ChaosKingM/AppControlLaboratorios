import { useNavigation } from '@react-navigation/native'
import { View, Text, Pressable, StyleSheet } from 'react-native'
import { styles } from './LaboratoryStyles';
import { probarClienteHTTP } from '../../services/testApi';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../../components/common/Button';
import DefaultTextField from '../../components/common/TextField';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

export default function LaboratoryScreen() {
    const {logout} = useAuth()
    return(
        <View>
            <Pressable style={styles.Button} onPress={logout}>
                <Text>Esta es la pantalla de Laboratorios</Text>
            </Pressable>
        </View>
    )
}

