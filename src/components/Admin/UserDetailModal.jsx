import {
  ActivityIndicator,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAccessibility } from '../../context/AccessibilityContext';
import { formatShortDateES } from '../../utils/admin';
import FormAlert from '../common/FormAlert';

export default function UserDetailModal({
  visible = false,
  user = null,
  isSelf = false,
  isLoading = false,
  error = '',
  onRequestToggleStatus,
  onClose,
}) {
  const insets = useSafeAreaInsets();
  const { colors, scaleFont } = useAccessibility();

  const isActive = user?.activo !== false;

  const infoRows = [
    { label: 'Matrícula', value: user?.matricula || '—', mono: true },
    { label: 'Correo', value: user?.email || '—', mono: true },
    { label: 'Rol', value: user?.rol || 'USER', mono: false },
    {
      label: 'Estatus',
      value: isActive ? 'Activo' : 'Inactivo',
      tone: isActive ? colors.greenText : colors.redText,
    },
    {
      label: 'Fecha de registro',
      value: formatShortDateES(user?.createdAt),
      mono: false,
    },
  ];

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType='slide'
      statusBarTranslucent={true}
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <Pressable
          style={styles.backdropTouchArea}
          onPress={onClose}
          accessible={false}
        />

        <View
          style={[
            styles.sheet,
            {
              backgroundColor: colors.card,
              paddingBottom: Math.max(insets.bottom, 24),
            },
          ]}
        >
          <View style={styles.handleWrap}>
            <View style={[styles.handleBar, { backgroundColor: colors.outline }]} />
          </View>

          <View style={styles.headerRow}>
            <View style={[styles.iconBadge, { backgroundColor: colors.royal }]}>
              <MaterialCommunityIcons
                name='account-outline'
                size={24}
                color={colors.accent}
              />
            </View>
            {isLoading && <ActivityIndicator size='small' color={colors.primary} />}
          </View>

          <Text style={[styles.title, { color: colors.text, fontSize: scaleFont(20) }]}>
            {user?.nombre || 'Detalle de usuario'}
          </Text>

          <FormAlert message={error} type='error' />

          <View
            style={[
              styles.infoBox,
              { backgroundColor: colors.surface, borderColor: colors.outline },
            ]}
          >
            {infoRows.map((row) => (
              <View key={row.label} style={styles.infoRow}>
                <Text
                  style={[
                    styles.infoLabel,
                    { color: colors.secondary, fontSize: scaleFont(12) },
                  ]}
                >
                  {row.label}
                </Text>
                <Text
                  style={[
                    row.mono ? styles.infoValueMono : styles.infoValue,
                    {
                      color: row.tone || colors.text,
                      fontSize: scaleFont(12),
                    },
                  ]}
                  numberOfLines={1}
                >
                  {row.value}
                </Text>
              </View>
            ))}
          </View>

          <View style={styles.actionsWrap}>
            {!isSelf && user && (
              <Pressable
                style={({ pressed }) => [
                  styles.toggleButton,
                  {
                    backgroundColor: isActive ? colors.redFill : colors.greenFill,
                    borderColor: isActive ? colors.redDot : colors.greenDot,
                  },
                  pressed && styles.pressed,
                ]}
                onPress={() => {
                  onClose?.();
                  onRequestToggleStatus?.(user);
                }}
                accessibilityRole='button'
              >
                <Text
                  style={[
                    styles.toggleButtonText,
                    {
                      color: isActive ? colors.redText : colors.greenText,
                      fontSize: scaleFont(14),
                    },
                  ]}
                >
                  {isActive ? 'Desactivar cuenta' : 'Activar cuenta'}
                </Text>
              </Pressable>
            )}

            <Pressable
              style={({ pressed }) => [
                styles.closeButton,
                { backgroundColor: colors.disabledFill },
                pressed && styles.pressed,
              ]}
              onPress={onClose}
              accessibilityRole='button'
            >
              <Text
                style={[
                  styles.closeButtonText,
                  { color: colors.secondary, fontSize: scaleFont(14) },
                ]}
              >
                Cerrar
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(22, 22, 26, 0.45)',
  },
  backdropTouchArea: {
    flex: 1,
  },
  sheet: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingTop: 12,
    paddingHorizontal: 24,
    gap: 14,
    shadowColor: '#16161A',
    shadowOffset: { width: 0, height: -6 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 16,
  },
  handleWrap: {
    width: '100%',
    alignItems: 'center',
    paddingBottom: 6,
  },
  handleBar: {
    width: 36,
    height: 4,
    borderRadius: 9999,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconBadge: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontFamily: 'PlusJakartaSans_700Bold',
    lineHeight: 26,
  },
  infoBox: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    gap: 10,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  infoLabel: {
    fontFamily: 'Inter_500Medium',
    lineHeight: 16,
  },
  infoValue: {
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 16,
    flexShrink: 1,
    textAlign: 'right',
  },
  infoValueMono: {
    fontFamily: 'JetBrainsMono_700Bold',
    lineHeight: 16,
    flexShrink: 1,
    textAlign: 'right',
  },
  actionsWrap: {
    paddingTop: 4,
    gap: 10,
  },
  toggleButton: {
    height: 46,
    borderRadius: 9999,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
  },
  toggleButtonText: {
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 20,
  },
  closeButton: {
    height: 44,
    borderRadius: 9999,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
  },
  closeButtonText: {
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 20,
  },
  pressed: {
    opacity: 0.85,
  },
});
