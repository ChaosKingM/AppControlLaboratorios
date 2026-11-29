import {Text, Pressable, StyleSheet} from 'react-native';


export default function Button({title = 'Botón', onPress, style, disabled = false}) {
    return (
        <Pressable
            style={[styles.button, disabled && styles.buttonDisabled, style]}
            onPress={onPress}
            disabled={disabled}
            accessibilityRole='button'
            accessibilityState={{ disabled }}
        >
            <Text style={[styles.text]}>{title}</Text>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    button: {
        backgroundColor: '#8A151B',
        height: 50,
        gap: 8,
        alignSelf: 'stretch',
        paddingHorizontal: 20,
        borderRadius: 9999,
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonDisabled: {
        opacity: 0.7,
    },
    text: {
    color: '#FFFFFF',
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
  },
})