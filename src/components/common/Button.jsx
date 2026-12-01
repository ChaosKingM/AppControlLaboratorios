import { Text, Pressable, StyleSheet } from 'react-native';
import { useAccessibility } from '../../context/AccessibilityContext';

export default function Button({ title = 'Botón', onPress, style, disabled = false }) {
  const { colors, scaleFont } = useAccessibility();

  return (
    <Pressable
      style={[
        styles.button,
        { backgroundColor: colors.primary },
        disabled && styles.buttonDisabled,
        style,
      ]}
      onPress={onPress}
      disabled={disabled}
      accessibilityRole='button'
      accessibilityState={{ disabled }}
    >
      <Text style={[styles.text, { fontSize: scaleFont(14) }]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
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
  },
});
