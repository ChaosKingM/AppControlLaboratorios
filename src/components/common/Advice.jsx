import { MaterialCommunityIcons } from '@expo/vector-icons';
}import { Text, StyleSheet, View } from 'react-native';

export default function Advice({
    texto = 'Ingresa exclusivamente con tu correo institucional @utr.edu.mx.',
}) {
    return (
        <View style={styles.container}>
            <MaterialCommunityIcons name='information-outline' size={18} color={'#3460DB'}/>
            <Text style={styles.text}>{texto}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        paddingHorizontal: 14,
        paddingVertical: 12,
        alignSelf: 'stretch',
        alignItems: 'center',
        flexDirection: 'row',
        gap:10,
        backgroundColor: '#EBF0FF',
        borderRadius:16
    },
    text:{
        flex: 1,
        fontFamily: 'Inter_400Regular',
        fontSize:12,
        lineHeight:18,
        color: '#525260'
    },
})