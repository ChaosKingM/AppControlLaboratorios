import { StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAccessibility } from '../../context/AccessibilityContext';
import useSessionTimer from '../../hooks/useSessionTimer';
import { formatHoursLabel, formatSessionStartDate } from '../../utils/laboratory';

export default function ActiveStationCard({ assignment }) {
  const { colors, scaleFont } = useAccessibility();
  const timer = useSessionTimer(assignment);

  const detailRows = [
    { label: 'Materia', value: assignment?.materia || '—', mono: false },
    { label: 'Inicio', value: formatSessionStartDate(assignment?.inicio), mono: false },
    { label: 'Uso solicitado', value: formatHoursLabel(assignment?.horasUso), mono: false },
    { label: 'Termina a las', value: timer.endTimeLabel, mono: true },
  ];

  const timerTone = timer.isExpired
    ? {
        bg: colors.redFill,
        border: colors.redDot,
        icon: 'alert-outline',
        iconColor: colors.redText,
        label: 'Tiempo excedido',
        labelColor: colors.redText,
        valueColor: colors.redText,
      }
    : {
        bg: colors.royal,
        border: colors.accent,
        icon: 'timer-outline',
        iconColor: colors.accent,
        label: 'Tiempo restante',
        labelColor: colors.secondary,
        valueColor: colors.accent,
      };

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
              row.mono ? styles.detailValueMono : styles.detailValue,
              { color: colors.text, fontSize: scaleFont(13) },
            ]}
            numberOfLines={1}
          >
            {row.value}
          </Text>
        </View>
      ))}

      {timer.hasTimer && (
        <>
          <View
            style={[
              styles.timerBox,
              {
                backgroundColor: timerTone.bg,
                borderColor: timerTone.border,
              },
            ]}
          >
            <View style={styles.timerLeft}>
              <MaterialCommunityIcons
                name={timerTone.icon}
                size={18}
                color={timerTone.iconColor}
              />
              <Text
                style={[
                  styles.timerLabel,
                  { color: timerTone.labelColor, fontSize: scaleFont(12) },
                ]}
              >
                {timerTone.label}
              </Text>
            </View>

            <Text
              style={[
                styles.timerValue,
                { color: timerTone.valueColor, fontSize: scaleFont(16) },
              ]}
            >
              {timer.formattedRemaining}
            </Text>
          </View>

          {timer.isExpired && (
            <Text
              style={[
                styles.expiredHint,
                { color: colors.redText, fontSize: scaleFont(11) },
              ]}
            >
              Tu horario estimado concluyó a las {timer.endClockLabel}. Libera el equipo cuando termines.
            </Text>
          )}
        </>
      )}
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
  detailValueMono: {
    fontFamily: 'JetBrainsMono_700Bold',
    lineHeight: 18,
    flexShrink: 1,
    textAlign: 'right',
    fontVariant: ['tabular-nums'],
  },
  timerBox: {
    marginTop: 4,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  timerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexShrink: 1,
  },
  timerLabel: {
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 16,
  },
  timerValue: {
    fontFamily: 'JetBrainsMono_700Bold',
    lineHeight: 20,
    fontVariant: ['tabular-nums'],
  },
  expiredHint: {
    fontFamily: 'Inter_500Medium',
    lineHeight: 16,
  },
});
