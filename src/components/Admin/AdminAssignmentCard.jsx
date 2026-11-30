import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAccessibility } from '../../context/AccessibilityContext';
import { formatTimeHHMM } from '../../utils/admin';

export default function AdminAssignmentCard({ assignment, onForceRelease }) {
  const { colors, scaleFont } = useAccessibility();

  const subtitle = [
    assignment?.usuario || 'Estudiante',
    assignment?.materia || 'Sin materia',
    formatTimeHHMM(assignment?.inicio),
  ].join(' · ');

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.outline,
        },
      ]}
    >
      <View style={styles.topRow}>
        <Text
          style={[
            styles.pcTitle,
            { color: colors.text, fontSize: scaleFont(14) },
          ]}
          numberOfLines={1}
        >
          {assignment?.pc || 'PC'} · {assignment?.laboratorio || ''}
        </Text>

        <View style={[styles.badge, { backgroundColor: colors.royal }]}>
          <View style={[styles.badgeDot, { backgroundColor: colors.accent }]} />
          <Text
            style={[
              styles.badgeText,
              { color: colors.accent, fontSize: scaleFont(11) },
            ]}
          >
            {assignment?.estatus || 'ASIGNADA'}
          </Text>
        </View>
      </View>

      <Text
        style={[
          styles.subtitle,
          { color: colors.secondary, fontSize: scaleFont(13) },
        ]}
        numberOfLines={2}
      >
        {subtitle}
      </Text>

      <Pressable
        style={({ pressed }) => [
          styles.releaseButton,
          {
            backgroundColor: colors.redFill,
            borderColor: colors.redDot,
          },
          pressed && styles.pressed,
        ]}
        onPress={() => onForceRelease?.(assignment)}
        accessibilityRole='button'
      >
        <MaterialCommunityIcons name='logout' size={18} color={colors.redDot} />
        <Text
          style={[
            styles.releaseButtonText,
            { color: colors.redDot, fontSize: scaleFont(14) },
          ]}
        >
          Liberar forzosamente
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    borderRadius: 20,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 8,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    width: '100%',
  },
  pcTitle: {
    fontFamily: 'JetBrainsMono_700Bold',
    lineHeight: 20,
    flex: 1,
    fontVariant: ['tabular-nums'],
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  badgeDot: {
    width: 6,
    height: 6,
    borderRadius: 9999,
  },
  badgeText: {
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 16,
  },
  subtitle: {
    fontFamily: 'Inter_400Regular',
    lineHeight: 18,
  },
  releaseButton: {
    height: 38,
    borderRadius: 9999,
    borderWidth: 1,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    width: '100%',
  },
  releaseButtonText: {
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 20,
  },
  pressed: {
    opacity: 0.82,
  },
});
