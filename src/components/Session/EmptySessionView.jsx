import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAccessibility } from '../../context/AccessibilityContext';

export default function EmptySessionView({ onExploreLabs }) {
  const { colors, scaleFont } = useAccessibility();

  return (
    <View style={styles.container}>
      <View style={[styles.iconCircle, { backgroundColor: colors.royal }]}>
        <MaterialCommunityIcons name='laptop' size={40} color={colors.accent} />
      </View>

      <Text
        style={[
          styles.title,
          { color: colors.text, fontSize: scaleFont(26) },
        ]}
      >
        Sin equipo asignado
      </Text>

      <Text
        style={[
          styles.subtitle,
          { color: colors.secondary, fontSize: scaleFont(15) },
        ]}
      >
        No tienes una computadora asignada. Elige una estación disponible para comenzar.
      </Text>

      <Pressable
        style={({ pressed }) => [
          styles.ctaButton,
          { backgroundColor: colors.primary },
          pressed && styles.ctaButtonPressed,
        ]}
        onPress={onExploreLabs}
        accessibilityRole='button'
      >
        <Text style={[styles.ctaText, { fontSize: scaleFont(14) }]}>
          Explorar laboratorios
        </Text>
        <MaterialCommunityIcons name='arrow-right' size={18} color='#FFFFFF' />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
    paddingVertical: 40,
    gap: 16,
  },
  iconCircle: {
    width: 88,
    height: 88,
    borderRadius: 9999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontFamily: 'PlusJakartaSans_700Bold',
    lineHeight: 32,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: 'Inter_400Regular',
    lineHeight: 22,
    textAlign: 'center',
  },
  ctaButton: {
    height: 48,
    borderRadius: 9999,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    width: '100%',
  },
  ctaButtonPressed: {
    opacity: 0.85,
  },
  ctaText: {
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 20,
    color: '#FFFFFF',
  },
});
