import { StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAccessibility } from '../../context/AccessibilityContext';
import { formatHoursLabel, formatSessionStartDate } from '../../utils/laboratory';

export default function ActiveStationCard({ assignment }) {
  const { colors, scaleFont } = useAccessibility();

  const detailRows = [
    { label: 'Materia', value: assignment?.materia || '—' },
    { label: 'Inicio', value: formatSessionStartDate(assignment?.inicio) },
    { label: 'Uso solicitado', value: formatHoursLabel(assignment?.horasUso) },
  ];

  return (
    <View style={[styles.card, { backgroundColor: colors.rose }]}>
      <View style={styles.topRow}>
        <View style={[styles.statusBadge, { backgroundColor: colors.royal }]}>
          <View style={[styles.statusDot, { backgroundColor: colors.accent }]} />
          <Text
            style={[
              styles.statusText,
              { color: colors.accent, fontSize: scaleFont(11) },
            ]}
          >
            {assignment?.estatus || 'ASIGNADA'}
          </Text>
        </View>

        <MaterialCommunityIcons
          name='laptop'
          size={20}
          color={colors.primaryOnSoft}
        />
      </View>

      <Text
        style={[
          styles.title,
          { color: colors.primaryOnSoft, fontSize: scaleFont(20) },
        ]}
      >
        {assignment?.pc || 'Equipo'} · {assignment?.laboratorio || ''}
      </Text>

      {detailRows.map((row) => (
        <View key={row.label} style={styles.detailRow}>
          <Text
            style={[
              styles.detailLabel,
              { color: colors.secondary, fontSize: scaleFont(12) },
            ]}
          >
            {row.label}
          </Text>
          <Text
            style={[
              styles.detailValue,
              { color: colors.text, fontSize: scaleFont(13) },
            ]}
            numberOfLines={1}
          >
            {row.value}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    borderRadius: 24,
    paddingHorizontal: 18,
    paddingVertical: 14,
    gap: 8,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 9999,
  },
  statusText: {
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 16,
  },
  title: {
    fontFamily: 'JetBrainsMono_700Bold',
    lineHeight: 26,
    fontVariant: ['tabular-nums'],
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    width: '100%',
  },
  detailLabel: {
    fontFamily: 'Inter_400Regular',
    lineHeight: 16,
  },
  detailValue: {
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 18,
    flexShrink: 1,
    textAlign: 'right',
  },
});
