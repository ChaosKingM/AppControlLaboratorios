import { StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAccessibility } from '../../context/AccessibilityContext';
import { getPeripheralsList } from '../../utils/laboratory';

export default function StationSummaryCard({ computer }) {
  const { colors, scaleFont } = useAccessibility();
  const peripherals = getPeripheralsList(computer?.perifericosIncluidos);

  return (
    <View style={[styles.card, { backgroundColor: colors.rose }]}>
      <View style={styles.topRow}>
        <View style={[styles.statusBadge, { backgroundColor: colors.greenFill }]}>
          <View style={[styles.statusDot, { backgroundColor: colors.greenDot }]} />
          <Text
            style={[
              styles.statusText,
              { color: colors.greenText, fontSize: scaleFont(11) },
            ]}
          >
            {computer?.estatus || 'DISPONIBLE'}
          </Text>
        </View>

        <MaterialCommunityIcons
          name='laptop'
          size={22}
          color={colors.primaryOnSoft}
        />
      </View>

      <Text
        style={[
          styles.title,
          { color: colors.primaryOnSoft, fontSize: scaleFont(20) },
        ]}
      >
        {computer?.numeroInventario || 'Equipo'} · {computer?.laboratorio || ''}
      </Text>

      <Text
        style={[
          styles.specs,
          { color: colors.secondary, fontSize: scaleFont(13) },
        ]}
      >
        {computer?.especificaciones || 'Sin especificaciones registradas'}
      </Text>

      <View style={styles.chipsRow}>
        {peripherals.map((item) => (
          <View
            key={item}
            style={[styles.chip, { backgroundColor: colors.card }]}
          >
            <Text
              style={[
                styles.chipText,
                { color: colors.text, fontSize: scaleFont(12) },
              ]}
            >
              {item}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    borderRadius: 24,
    padding: 20,
    gap: 12,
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
  specs: {
    fontFamily: 'JetBrainsMono_500Medium',
    lineHeight: 18,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 9999,
  },
  chipText: {
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 16,
  },
});
