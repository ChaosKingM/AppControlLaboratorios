import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAccessibility } from '../../context/AccessibilityContext';
import { LEGEND_ITEMS } from '../../utils/laboratory';

export default function LaboratoryFiltersHeader({
  title = 'Laboratorios',
  activeAssignment = null,
  onPressActiveSession,
  selectedLab = '',
  selectedStatus = '',
  selectedStatusLabel = 'Todos',
  onOpenLabPicker,
  onOpenStatusPicker,
  onToggleLegendStatus,
  legendItems = LEGEND_ITEMS,
}) {
  const { colors, scaleFont } = useAccessibility();

  return (
    <View style={styles.container}>
      <Text style={[styles.pageTitle, { color: colors.text, fontSize: scaleFont(24) }]}>
        {title}
      </Text>

      {Boolean(activeAssignment) && (
        <Pressable
          style={({ pressed }) => [
            styles.activeBanner,
            { backgroundColor: colors.royal },
            pressed && styles.activeBannerPressed,
          ]}
          onPress={onPressActiveSession}
          accessibilityRole='button'
        >
          <View style={styles.activeBannerLeft}>
            <MaterialCommunityIcons
              name='information-outline'
              size={18}
              color={colors.accent}
            />
            <Text
              style={[
                styles.activeBannerText,
                { color: colors.accent, fontSize: scaleFont(12) },
              ]}
              numberOfLines={1}
            >
              Sesión activa: {activeAssignment.pc}
            </Text>
          </View>
          <Text
            style={[
              styles.activeBannerLink,
              { color: colors.accent, fontSize: scaleFont(13) },
            ]}
          >
            Ver →
          </Text>
        </Pressable>
      )}

      <View style={styles.filtersRow}>
        <Pressable
          style={({ pressed }) => [
            styles.filterCard,
            { backgroundColor: colors.card, borderColor: colors.outline },
            pressed && { backgroundColor: colors.surface },
          ]}
          onPress={onOpenLabPicker}
          accessibilityRole='button'
          accessibilityLabel='Filtrar por laboratorio'
        >
          <View style={styles.filterTextWrap}>
            <Text style={[styles.filterLabel, { color: colors.secondary, fontSize: scaleFont(10) }]}>
              Laboratorio
            </Text>
            <Text
              style={[styles.filterValue, { color: colors.text, fontSize: scaleFont(13) }]}
              numberOfLines={1}
            >
              {selectedLab || 'Todos'}
            </Text>
          </View>
          <MaterialCommunityIcons name='chevron-down' size={18} color={colors.secondary} />
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.filterCard,
            { backgroundColor: colors.card, borderColor: colors.outline },
            pressed && { backgroundColor: colors.surface },
          ]}
          onPress={onOpenStatusPicker}
          accessibilityRole='button'
          accessibilityLabel='Filtrar por estatus'
        >
          <View style={styles.filterTextWrap}>
            <Text style={[styles.filterLabel, { color: colors.secondary, fontSize: scaleFont(10) }]}>
              Estatus
            </Text>
            <Text
              style={[styles.filterValue, { color: colors.text, fontSize: scaleFont(13) }]}
              numberOfLines={1}
            >
              {selectedStatusLabel}
            </Text>
          </View>
          <MaterialCommunityIcons name='chevron-down' size={18} color={colors.secondary} />
        </Pressable>
      </View>

      <View style={styles.legendRow}>
        {legendItems.map((item) => {
          const isActive = selectedStatus === item.value;
          return (
            <Pressable
              key={item.value}
              style={styles.legendItem}
              onPress={() => onToggleLegendStatus?.(item.value)}
              accessibilityRole='button'
            >
              <View style={[styles.legendDot, { backgroundColor: item.dotColor }]} />
              <Text
                style={[
                  styles.legendText,
                  { color: isActive ? colors.text : colors.secondary, fontSize: scaleFont(11) },
                  isActive && styles.legendTextActive,
                ]}
              >
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 14,
    marginBottom: 2,
  },
  pageTitle: {
    fontFamily: 'PlusJakartaSans_700Bold',
    fontSize: 24,
    lineHeight: 30,
    color: '#16161A',
  },
  activeBanner: {
    backgroundColor: '#EBF0FF',
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  activeBannerPressed: {
    opacity: 0.85,
  },
  activeBannerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  activeBannerText: {
    fontFamily: 'JetBrainsMono_500Medium',
    fontSize: 12,
    lineHeight: 16,
    color: '#3460DB',
    flex: 1,
  },
  activeBannerLink: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 13,
    lineHeight: 18,
    color: '#3460DB',
  },
  filtersRow: {
    flexDirection: 'row',
    gap: 10,
    width: '100%',
  },
  filterCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E6E6EC',
    borderRadius: 14,
    paddingLeft: 12,
    paddingRight: 10,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
  },
  filterCardPressed: {
    backgroundColor: '#F6F6F8',
  },
  filterTextWrap: {
    flex: 1,
    gap: 1,
  },
  filterLabel: {
    fontFamily: 'Inter_400Regular',
    fontSize: 10,
    lineHeight: 14,
    color: '#525260',
  },
  filterValue: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 13,
    lineHeight: 18,
    color: '#16161A',
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 14,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingVertical: 2,
  },
  legendDot: {
    width: 7,
    height: 7,
    borderRadius: 9999,
  },
  legendText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 11,
    lineHeight: 16,
    color: '#525260',
  },
  legendTextActive: {
    fontFamily: 'Inter_600SemiBold',
    color: '#16161A',
  },
});
