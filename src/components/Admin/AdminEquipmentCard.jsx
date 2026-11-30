import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAccessibility } from '../../context/AccessibilityContext';
import { getEquipmentStatusLabel } from '../../utils/admin';

export default function AdminEquipmentCard({ item, onPressEdit }) {
  const { colors, scaleFont } = useAccessibility();

  const statusMap = {
    DISPONIBLE: {
      bg: colors.greenFill,
      dot: colors.greenDot,
      text: colors.greenText,
    },
    EN_USO: {
      bg: colors.royal,
      dot: colors.accent,
      text: colors.accent,
    },
    MANTENIMIENTO: {
      bg: colors.amberFill,
      dot: colors.amberDot,
      text: colors.amberText,
    },
    BAJA: {
      bg: colors.redFill,
      dot: colors.redDot,
      text: colors.redText,
    },
  };

  const statusInfo = statusMap[item.estatus] || statusMap.DISPONIBLE;

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.card, borderColor: colors.outline },
      ]}
    >
      <View style={styles.topRow}>
        <Text
          style={[styles.type, { color: colors.text, fontSize: scaleFont(15) }]}
          numberOfLines={1}
        >
          {item.tipo || 'Periférico'}
        </Text>

        <View style={[styles.statusBadge, { backgroundColor: statusInfo.bg }]}>
          <View style={[styles.statusDot, { backgroundColor: statusInfo.dot }]} />
          <Text
            style={[
              styles.statusText,
              { color: statusInfo.text, fontSize: scaleFont(10) },
            ]}
          >
            {getEquipmentStatusLabel(item.estatus)}
          </Text>
        </View>
      </View>

      <Text
        style={[styles.meta, { color: colors.secondary, fontSize: scaleFont(11) }]}
        numberOfLines={1}
      >
        {item.numeroSerie || '—'} · {item.laboratorio || '—'}
      </Text>

      {Boolean(item.descripcion) && (
        <Text
          style={[
            styles.description,
            { color: colors.secondary, fontSize: scaleFont(12) },
          ]}
          numberOfLines={2}
        >
          {item.descripcion}
        </Text>
      )}

      <Pressable
        style={({ pressed }) => [
          styles.editButton,
          { backgroundColor: colors.royal },
          pressed && styles.pressed,
        ]}
        onPress={() => onPressEdit?.(item)}
        accessibilityRole='button'
        accessibilityLabel={`Editar periférico ${item.numeroSerie}`}
      >
        <MaterialCommunityIcons name='pencil-outline' size={15} color={colors.accent} />
        <Text
          style={[
            styles.editButtonText,
            { color: colors.accent, fontSize: scaleFont(12) },
          ]}
        >
          Editar periférico
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    borderRadius: 18,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 7,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  type: {
    fontFamily: 'PlusJakartaSans_700Bold',
    lineHeight: 20,
    flex: 1,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 9999,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 9999,
  },
  statusText: {
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 14,
  },
  meta: {
    fontFamily: 'JetBrainsMono_500Medium',
    lineHeight: 16,
  },
  description: {
    fontFamily: 'Inter_400Regular',
    lineHeight: 17,
  },
  editButton: {
    marginTop: 2,
    height: 36,
    borderRadius: 9999,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 14,
  },
  editButtonText: {
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 16,
  },
  pressed: {
    opacity: 0.85,
  },
});
