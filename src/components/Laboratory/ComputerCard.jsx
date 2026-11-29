import { Pressable, StyleSheet, Text, View } from 'react-native';

//Configuraciones de los estatuses
export const STATUS_CONFIG = {
  DISPONIBLE: {
    label: 'Disponible',
    bg: '#E7F8F0',
    dot: '#12B76A',
    text: '#067647',
  },
  OCUPADA: {
    label: 'Ocupada',
    bg: '#FEECEB',
    dot: '#F04438',
    text: '#B42318',
  },
  MANTENIMIENTO: {
    label: 'Mantenimiento',
    bg: '#FEF5E7',
    dot: '#F79009',
    text: '#924E00',
  },
};

//Tarjeta de las computadoras
export default function ComputerCard({ computer, onSelect }) {
  const statusInfo = STATUS_CONFIG[computer.estatus] || STATUS_CONFIG.MANTENIMIENTO;
  const isAvailable = computer.estatus === 'DISPONIBLE';

  return (

    /* Esta es la tarjeta */
    <View style={styles.card}>
      <View style={styles.topContent}>
        <Text style={styles.code} numberOfLines={1}>
          {computer.numeroInventario}
        </Text>

        {/* Estas son las badges que indican el estado de la computadora */}
        <View style={[styles.badge, { backgroundColor: statusInfo.bg }]}>
          <View style={[styles.badgeDot, { backgroundColor: statusInfo.dot }]} />
          <Text style={[styles.badgeText, { color: statusInfo.text }]} numberOfLines={1}>
            {statusInfo.label}
          </Text>
        </View>

        {/* Estas son las especificaciones de la tarjeta */}
        <View style={styles.specsWrap}>
          <Text style={styles.specsText} numberOfLines={2}>
            {computer.especificaciones || 'Sin especificaciones'}
          </Text>
          <Text style={styles.labText} numberOfLines={1}>
            {computer.laboratorio}
          </Text>
        </View>
      </View>

       {/* Botón de selección de laboratorio */}
      <Pressable
        style={({ pressed }) => [
          styles.actionButton,
          isAvailable ? styles.actionButtonActive : styles.actionButtonDisabled,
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
            isAvailable ? styles.actionButtonTextActive : styles.actionButtonTextDisabled,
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
