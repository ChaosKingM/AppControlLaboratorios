import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAccessibility } from '../../context/AccessibilityContext';

//Tarjeta de las computadoras
export default function ComputerCard({ computer, onSelect, onPressDetail }) {
  const { colors, scaleFont } = useAccessibility();

  //Configuraciones de los estatuses adaptadas al tema activo
  const statusMap = {
    DISPONIBLE: {
      label: 'Disponible',
      bg: colors.greenFill,
      dot: colors.greenDot,
      text: colors.greenText,
    },
    OCUPADA: {
      label: 'Ocupada',
      bg: colors.redFill,
      dot: colors.redDot,
      text: colors.redText,
    },
    MANTENIMIENTO: {
      label: 'Mantenimiento',
      bg: colors.amberFill,
      dot: colors.amberDot,
      text: colors.amberText,
    },
  };

  const statusInfo = statusMap[computer.estatus] || statusMap.MANTENIMIENTO;
  const isAvailable = computer.estatus === 'DISPONIBLE';

  return (
    /* Esta es la tarjeta */
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.outline }]}>
      <Pressable
        style={({ pressed }) => [styles.topContent, pressed && styles.actionButtonPressed]}
        onPress={() => onPressDetail?.(computer)}
        accessibilityRole='button'
        accessibilityLabel={`Ver detalle de ${computer.numeroInventario}`}
      >
        <View style={styles.codeRow}>
          <Text
            style={[styles.code, { color: colors.text, fontSize: scaleFont(15) }]}
            numberOfLines={1}
          >
            {computer.numeroInventario}
          </Text>
          <MaterialCommunityIcons
            name='chevron-right'
            size={18}
            color={colors.secondary}
          />
        </View>

        {/* Estas son las badges que indican el estado de la computadora */}
        <View style={[styles.badge, { backgroundColor: statusInfo.bg }]}>
          <View style={[styles.badgeDot, { backgroundColor: statusInfo.dot }]} />
          <Text
            style={[styles.badgeText, { color: statusInfo.text, fontSize: scaleFont(11) }]}
            numberOfLines={1}
          >
            {statusInfo.label}
          </Text>
        </View>

        {/* Estas son las especificaciones de la tarjeta */}
        <View style={styles.specsWrap}>
          <Text
            style={[styles.specsText, { color: colors.secondary, fontSize: scaleFont(11) }]}
            numberOfLines={2}
          >
            {computer.especificaciones || 'Sin especificaciones'}
          </Text>
          <Text
            style={[styles.labText, { color: colors.secondary, fontSize: scaleFont(11) }]}
            numberOfLines={1}
          >
            {computer.laboratorio}
          </Text>
        </View>
      </Pressable>

      {/* Botón principal: Elegir (disponible) o Ver detalle (ocupada/mantenimiento) */}
      <Pressable
        style={({ pressed }) => [
          styles.actionButton,
          { backgroundColor: isAvailable ? colors.primary : colors.surface },
          !isAvailable && { borderColor: colors.outline, borderWidth: 1 },
          pressed && styles.actionButtonPressed,
        ]}
        onPress={
          isAvailable
            ? () => onSelect?.(computer)
            : () => onPressDetail?.(computer)
        }
        accessibilityRole='button'
      >
        <Text
          style={[
            styles.actionButtonText,
            {
              color: isAvailable ? '#FFFFFF' : colors.secondary,
              fontSize: scaleFont(13),
            },
          ]}
        >
          {isAvailable ? 'Elegir →' : 'Ver detalle'}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E6E6EC',
    borderRadius: 20,
    padding: 14,
    gap: 10,
    justifyContent: 'space-between',
  },
  topContent: {
    gap: 10,
    alignItems: 'flex-start',
    width: '100%',
  },
  codeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    gap: 4,
  },
  code: {
    fontFamily: 'JetBrainsMono_700Bold',
    fontSize: 15,
    lineHeight: 20,
    color: '#16161A',
    fontVariant: ['tabular-nums'],
    flex: 1,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 9999,
    alignSelf: 'flex-start',
  },
  badgeDot: {
    width: 6,
    height: 6,
    borderRadius: 9999,
  },
  badgeText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 11,
    lineHeight: 16,
  },
  specsWrap: {
    gap: 2,
    width: '100%',
  },
  specsText: {
    fontFamily: 'JetBrainsMono_500Medium',
    fontSize: 11,
    lineHeight: 16,
    color: '#525260',
  },
  labText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 11,
    lineHeight: 16,
    color: '#525260',
  },
  actionButton: {
    height: 38,
    borderRadius: 9999,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    width: '100%',
  },
  actionButtonPressed: {
    opacity: 0.85,
  },
  actionButtonText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 13,
    lineHeight: 18,
  },
});
