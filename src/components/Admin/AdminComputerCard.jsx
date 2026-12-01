import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAccessibility } from '../../context/AccessibilityContext';

export default function AdminComputerCard({
  item,
  isToggling = false,
  onPressEdit,
  onPressToggleStatus,
  onPressDetail,
}) {
  const { colors, scaleFont } = useAccessibility();

  const statusMap = {
    DISPONIBLE: {
      label: 'DISPONIBLE',
      bg: colors.greenFill,
      dot: colors.greenDot,
      text: colors.greenText,
    },
    OCUPADA: {
      label: 'EN USO',
      bg: colors.redFill,
      dot: colors.redDot,
      text: colors.redText,
    },
    MANTENIMIENTO: {
      label: 'MANTENIMIENTO',
      bg: colors.amberFill,
      dot: colors.amberDot,
      text: colors.amberText,
    },
  };

  const statusInfo = statusMap[item.estatus] || statusMap.MANTENIMIENTO;
  const isOccupied = item.estatus === 'OCUPADA';
  const isMaintenance = item.estatus === 'MANTENIMIENTO';

  const toggleBg = isMaintenance ? colors.greenFill : colors.amberFill;
  const toggleTextColor = isMaintenance ? colors.greenText : colors.amberText;
  const toggleLabel = isToggling
    ? 'Guardando...'
    : isMaintenance
      ? 'Disponible'
      : 'Mantenimiento';

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.card, borderColor: colors.outline },
      ]}
    >
      <Pressable
        style={({ pressed }) => [styles.headerArea, pressed && styles.pressed]}
        onPress={() => onPressDetail?.(item)}
        accessibilityRole='button'
        accessibilityLabel={`Ver detalle de ${item.numeroInventario}`}
      >
        <View style={styles.topRow}>
          <Text
            style={[styles.code, { color: colors.text, fontSize: scaleFont(14) }]}
            numberOfLines={1}
          >
            {item.numeroInventario} · {item.laboratorio}
          </Text>

          <View style={[styles.statusBadge, { backgroundColor: statusInfo.bg }]}>
            <View style={[styles.statusDot, { backgroundColor: statusInfo.dot }]} />
            <Text
              style={[
                styles.statusText,
                { color: statusInfo.text, fontSize: scaleFont(10) },
              ]}
            >
              {statusInfo.label}
            </Text>
          </View>
        </View>

        <Text
          style={[styles.specs, { color: colors.secondary, fontSize: scaleFont(11) }]}
          numberOfLines={2}
        >
          {item.especificaciones || 'Sin especificaciones'}
        </Text>

        {Boolean(item.ultimoReporteFalla) && (
          <View style={styles.faultSnippetRow}>
            <MaterialCommunityIcons
              name='alert-outline'
              size={13}
              color={colors.amberText}
            />
            <Text
              style={[
                styles.faultSnippet,
                { color: colors.amberText, fontSize: scaleFont(11) },
              ]}
              numberOfLines={1}
            >
              Falla: {item.ultimoReporteFalla}
            </Text>
          </View>
        )}
      </Pressable>

      <View style={styles.actionsRow}>
        <Pressable
          style={({ pressed }) => [
            styles.actionBtn,
            { backgroundColor: colors.royal },
            pressed && styles.pressed,
          ]}
          onPress={() => onPressEdit?.(item)}
          accessibilityRole='button'
          accessibilityLabel={`Editar ${item.numeroInventario}`}
        >
          <MaterialCommunityIcons name='pencil-outline' size={15} color={colors.accent} />
          <Text
            style={[
              styles.actionBtnText,
              { color: colors.accent, fontSize: scaleFont(12) },
            ]}
          >
            Editar
          </Text>
        </Pressable>

        {isOccupied ? (
          <View
            style={[
              styles.actionBtn,
              {
                backgroundColor: colors.surface,
                borderColor: colors.outline,
                borderWidth: 1,
              },
            ]}
          >
            <Text
              style={[
                styles.actionBtnText,
                { color: colors.disabledText, fontSize: scaleFont(12) },
              ]}
              numberOfLines={1}
            >
              En sesión activa
            </Text>
          </View>
        ) : (
          <Pressable
            style={({ pressed }) => [
              styles.actionBtn,
              {
                backgroundColor: toggleBg,
                borderColor: toggleTextColor,
                borderWidth: 1,
              },
              isToggling && styles.disabled,
              pressed && !isToggling && styles.pressed,
            ]}
            onPress={() => onPressToggleStatus?.(item)}
            disabled={isToggling}
            accessibilityRole='button'
          >
            <Text
              style={[
                styles.actionBtnText,
                { color: toggleTextColor, fontSize: scaleFont(12) },
              ]}
              numberOfLines={1}
            >
              {toggleLabel}
            </Text>
          </Pressable>
        )}
      </View>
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
    gap: 10,
  },
  headerArea: {
    gap: 5,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  code: {
    fontFamily: 'JetBrainsMono_700Bold',
    lineHeight: 18,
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
  specs: {
    fontFamily: 'JetBrainsMono_500Medium',
    lineHeight: 16,
  },
  faultSnippetRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 1,
  },
  faultSnippet: {
    fontFamily: 'Inter_500Medium',
    lineHeight: 15,
    flex: 1,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  actionBtn: {
    flex: 1,
    height: 36,
    borderRadius: 9999,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 12,
  },
  actionBtnText: {
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 16,
  },
  pressed: {
    opacity: 0.85,
  },
  disabled: {
    opacity: 0.65,
  },
});
