import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useAccessibility } from '../../context/AccessibilityContext';

//Tarjeta de las computadoras
export default function ComputerCard({ computer, onSelect }) {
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
      <View style={styles.topContent}>
        <Text
          style={[styles.code, { color: colors.text, fontSize: scaleFont(15) }]}
          numberOfLines={1}
        >
          {computer.numeroInventario}
        </Text>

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
      </View>

      {/* Botón de selección de laboratorio */}
      <Pressable
        style={({ pressed }) => [
          styles.actionButton,
          { backgroundColor: isAvailable ? colors.primary : colors.disabledFill },
          isAvailable && pressed && styles.actionButtonPressed,
        ]}
        onPress={isAvailable ? () => onSelect?.(computer) : undefined}
        disabled={!isAvailable}
        accessibilityRole='button'
        accessibilityState={{ disabled: !isAvailable }}
      >
        <Text
          style={[
            styles.actionButtonText,
            {
              color: isAvailable ? '#FFFFFF' : colors.disabledText,
              fontSize: scaleFont(13),
            },
          ]}
        >
          {isAvailable ? 'Elegir →' : 'No disponible'}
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
  },
  code: {
    fontFamily: 'JetBrainsMono_700Bold',
    fontSize: 15,
    lineHeight: 20,
    color: '#16161A',
    fontVariant: ['tabular-nums'],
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
  actionButtonActive: {
    backgroundColor: '#8A151B',
  },
  actionButtonDisabled: {
    backgroundColor: '#F0F0F4',
  },
  actionButtonPressed: {
    opacity: 0.85,
  },
  actionButtonText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 13,
    lineHeight: 18,
  },
  actionButtonTextActive: {
    color: '#FFFFFF',
  },
  actionButtonTextDisabled: {
    color: '#9A9AA8',
  },
});
