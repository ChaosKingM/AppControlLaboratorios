import { useState } from 'react';
import {View, Text, TextInput, StyleSheet, Pressable} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function TextField({
    upTitle='Titulo de la cosa', 
    placeholder='Lo que debe de escribir', 
    icono, 
    isPassword=false,
    setText, 
    text, 
    isError = false,
    errorText = '',
    ...textInputProps
    }) {

    const [showPassword, setShowPassword] = useState(false)

    return(
        <View style={styles.container}>
            <Text style={styles.upperText}>{upTitle}</Text>

            {/* Contenedor del input */}
            <View style={styles.inputContainer}>
                {icono}
                <TextInput 
                onChangeText={setText} 
                value={text} 
                placeholder={placeholder} 
                placeholderTextColor='#8E8E9E'
                secureTextEntry={isPassword && !showPassword}
                style={styles.textInput}
                {...textInputProps}
                />

                {/* Esto solo para si son contraseñas */}
                {isPassword && (
                    <Pressable
                        onPress={() => setShowPassword(!showPassword)}
                        accessibilityRole='button'
                        accessibilityLabel={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                    >
                        <Text style={styles.showText}>
                            {showPassword ? 'Ocultar' : 'Mostrar'}
                        </Text>
                    </Pressable>
                )}
                
            </View>
            
            {isError && (
                <View style={styles.errorContainer}>
                    <MaterialCommunityIcons name='close-circle-outline' size={20} color={'#ff0000ff'}/>
                    <Text style={styles.errorText}>{errorText}</Text>
                </View>
            )}

        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        gap: 5,

    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        height:48,
        borderRadius:14,
        paddingHorizontal:14,
        borderWidth:1,
        borderColor: '#E6E6EC',
        backgroundColor: '#F6F6F8',
        gap:10,
    },
    textInput: {
        flex: 1,
        fontFamily: 'Inter_400Regular',
        fontSize: 14,
        color: '#16161A',
    },
    showText: {
        fontFamily: 'Inter_600SemiBold',
        fontSize:12,
        lineHeight:16,
        color:'#3460DB'
    },  
    upperText: {
        fontFamily: 'Inter_600SemiBold',
        fontSize: 12,
        lineHeight: 16,
        color: '#525260'
    },
    errorContainer: {
        flexDirection: 'row',
        backgroundColor: '#FCEBEC',
        paddingVertical: 8,
        paddingHorizontal: 14,
        alignItems: 'center',
        gap: 10,
        borderRadius: 9999
    },
    errorText: {
        flex: 1,
        color: '#ff0000ff',
        fontFamily: 'Inter_400Regular',
        fontSize: 12,
        lineHeight: 18
    }
})