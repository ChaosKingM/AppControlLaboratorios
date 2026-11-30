import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAccessibility } from '../../context/AccessibilityContext';

export default function AdminUserCard({
  item,
  draftRole,
  isSelf = false,
  onOpenRolePicker,
  onPressSaveRole,
  onPressToggleStatus,
  onPressDetail,
}) {
  const { colors, scaleFont } = useAccessibility();

  const displayedRole = draftRole || item.rol || 'USER';
  const hasPendingChange = Boolean(draftRole && draftRole !== item.rol);
  const isActive = item.activo !== false;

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
        <Pressable
          style={({ pressed }) => [styles.nameHitArea, pressed && styles.pressed]}
          onPress={() => onPressDetail?.(item)}
          accessibilityRole='button'
          accessibilityLabel={`Ver detalle de ${item.nombre}`}
        >
          <Text
            style={[
              styles.name,
              { color: colors.text, fontSize: scaleFont(15) },
            ]}
            numberOfLines={1}
          >
            {item.nombre || 'Usuario'}
          </Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.statusBadge,
            {
              backgroundColor: isActive ? colors.greenFill : colors.redFill,
              borderColor: isActive ? colors.greenText : colors.redText,
            },
            !isSelf && pressed && styles.pressed,
            isSelf && styles.selfBadge,
          ]}
          onPress={isSelf ? undefined : () => onPressToggleStatus?.(item)}
          disabled={isSelf}
          accessibilityRole='button'
          accessibilityState={{ disabled: isSelf }}
          accessibilityLabel={
            isSelf
              ? 'Tu cuenta está activa'
              : isActive
                ? `Desactivar a ${item.nombre}`
                : `Activar a ${item.nombre}`
          }
        >
          {isActive && (
            <View style={[styles.statusDot, { backgroundColor: colors.greenDot }]} />
          )}
          <Text
            style={[
              styles.statusText,
              {
                color: isActive ? colors.greenText : colors.redText,
                fontSize: scaleFont(11),
              },
            ]}
          >
            {isActive ? 'Activo' : 'Inactivo'}
          </Text>
        </Pressable>
      </View>

      <Pressable
        style={({ pressed }) => [styles.metaRow, pressed && styles.pressed]}
        onPress={() => onPressDetail?.(item)}
        accessibilityRole='button'
        accessibilityLabel={`Consultar detalle de ${item.nombre}`}
      >
        <Text
          style={[
            styles.meta,
            { color: colors.secondary, fontSize: scaleFont(11) },
          ]}
          numberOfLines={1}
        >
          {item.matricula || '—'} · {item.email || ''}
        </Text>
        <Text
          style={[
            styles.detailLink,
            { color: colors.primaryOnSoft, fontSize: scaleFont(11) },
          ]}
        >
          Detalle ›
        </Text>
      </Pressable>

      <View style={styles.actionsRow}>
        <Pressable
          style={({ pressed }) => [
            styles.rolePicker,
            { backgroundColor: isSelf ? colors.disabledFill : colors.royal },
            pressed && !isSelf && styles.pressed,
          ]}
          onPress={isSelf ? undefined : () => onOpenRolePicker?.(item)}
          disabled={isSelf}
          accessibilityRole='button'
          accessibilityState={{ disabled: isSelf }}
          accessibilityLabel={`Cambiar rol de ${item.nombre}`}
        >
          <Text
            style={[
              styles.roleLabel,
              {
                color: isSelf ? colors.secondary : colors.accent,
                fontSize: scaleFont(12),
              },
            ]}
          >
            {isSelf ? `Rol: ${displayedRole} (Tú)` : `Rol: ${displayedRole}`}
          </Text>
          {!isSelf && (
            <MaterialCommunityIcons
              name='chevron-down'
              size={18}
              color={colors.accent}
            />
          )}
        </Pressable>

        {hasPendingChange && !isSelf && (
          <Pressable
            style={({ pressed }) => [
              styles.saveButton,
              { backgroundColor: colors.accent },
              pressed && styles.pressed,
            ]}
            onPress={() => onPressSaveRole?.(item)}
            accessibilityRole='button'
          >
            <MaterialCommunityIcons name='check' size={16} color='#FFFFFF' />
            <Text style={[styles.saveLabel, { fontSize: scaleFont(12) }]}>
              Guardar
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
    borderRadius: 20,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 11,
    gap: 6,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    width: '100%',
  },
  nameHitArea: {
    flex: 1,
  },
  name: {
    fontFamily: 'PlusJakartaSans_700Bold',
    lineHeight: 20,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
    borderWidth: 1,
  },
  selfBadge: {
    opacity: 0.75,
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
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  meta: {
    fontFamily: 'JetBrainsMono_500Medium',
    lineHeight: 16,
    flex: 1,
  },
  detailLink: {
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 16,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    width: '100%',
    marginTop: 2,
  },
  rolePicker: {
    flex: 1,
    height: 36,
    borderRadius: 9999,
    paddingLeft: 14,
    paddingRight: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  roleLabel: {
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 16,
  },
  saveButton: {
    height: 36,
    borderRadius: 9999,
    paddingLeft: 14,
    paddingRight: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  saveLabel: {
    fontFamily: 'Inter_600SemiBold',
    color: '#FFFFFF',
  },
  pressed: {
    opacity: 0.85,
  },
});
