import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAccessibility } from '../../context/AccessibilityContext';

export default function LaboratoryStateView({
  isLoading = false,
  error = '',
  hasActiveFilters = false,
  onRetry,
  onClearFilters,
  loadingTitle = 'Cargando estaciones…',
  loadingSubtitle = 'Actualizando la disponibilidad del laboratorio.',
  errorTitle = 'Error de conexión',
  emptyTitle = 'Sin resultados',
  emptyFilteredDescription = 'Ninguna estación coincide con los filtros seleccionados.',
  emptyDefaultDescription = 'No hay estaciones registradas por el momento.',
}) {
  const { colors, scaleFont } = useAccessibility();

  if (isLoading) {
    return (
      <View
        style={[
          styles.loadingCard,
          { backgroundColor: colors.card, borderColor: colors.outline },
        ]}
      >
        <View style={styles.loadingHeader}>
          <View style={[styles.loadingIconBox, { backgroundColor: colors.royal }]}>
            <ActivityIndicator size='small' color={colors.accent} />
          </View>
          <Text
            style={[
              styles.loadingTitle,
              { color: colors.text, fontSize: scaleFont(18) },
            ]}
          >
            {loadingTitle}
          </Text>
        </View>
        <Text
          style={[
            styles.loadingSubtitle,
            { color: colors.secondary, fontSize: scaleFont(13) },
          ]}
        >
          {loadingSubtitle}
        </Text>
        <View style={styles.skeletonRow}>
          <View style={[styles.skeletonBarLong, { backgroundColor: colors.disabledFill }]} />
          <View style={[styles.skeletonBarShort, { backgroundColor: colors.disabledFill }]} />
        </View>
      </View>
    );
  }

  if (error) {
    return (
      <View
        style={[
          styles.stateCard,
          { backgroundColor: colors.card, borderColor: colors.outline },
        ]}
      >
        <View style={[styles.iconCircleError, { backgroundColor: colors.redFill }]}>
          <MaterialCommunityIcons name='wifi-off' size={32} color={colors.redDot} />
        </View>
        <Text style={[styles.stateTitle, { color: colors.text, fontSize: scaleFont(20) }]}>
          {errorTitle}
        </Text>
        <Text
          style={[
            styles.stateDescription,
            { color: colors.secondary, fontSize: scaleFont(13) },
          ]}
        >
          {error}
        </Text>
        <Pressable
          style={({ pressed }) => [
            styles.retryButton,
            { backgroundColor: colors.primary },
            pressed && styles.buttonPressed,
          ]}
          onPress={onRetry}
          accessibilityRole='button'
        >
          <Text style={[styles.buttonText, { fontSize: scaleFont(14) }]}>Reintentar</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View
      style={[
        styles.stateCard,
        { backgroundColor: colors.card, borderColor: colors.outline },
      ]}
    >
      <View style={[styles.iconCircleEmpty, { backgroundColor: colors.royal }]}>
        <MaterialCommunityIcons
          name='magnify-remove-outline'
          size={32}
          color={colors.accent}
        />
      </View>
      <Text style={[styles.stateTitle, { color: colors.text, fontSize: scaleFont(20) }]}>
        {emptyTitle}
      </Text>
      <Text
        style={[
          styles.stateDescription,
          { color: colors.secondary, fontSize: scaleFont(13) },
        ]}
      >
        {hasActiveFilters ? emptyFilteredDescription : emptyDefaultDescription}
      </Text>
      {hasActiveFilters ? (
        <Pressable
          style={({ pressed }) => [
            styles.clearButton,
            { backgroundColor: colors.accent },
            pressed && styles.buttonPressed,
          ]}
          onPress={onClearFilters}
          accessibilityRole='button'
        >
          <Text style={[styles.buttonText, { fontSize: scaleFont(14) }]}>Limpiar filtros</Text>
        </Pressable>
      ) : (
        <Pressable
          style={({ pressed }) => [
            styles.retryButton,
            { backgroundColor: colors.primary },
            pressed && styles.buttonPressed,
          ]}
          onPress={onRetry}
          accessibilityRole='button'
        >
          <Text style={[styles.buttonText, { fontSize: scaleFont(14) }]}>Actualizar</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  loadingCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E6E6EC',
    borderRadius: 24,
    padding: 24,
    gap: 12,
    marginTop: 4,
  },
  loadingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  loadingIconBox: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#EBF0FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingTitle: {
    fontFamily: 'PlusJakartaSans_700Bold',
    fontSize: 18,
    lineHeight: 24,
    color: '#16161A',
    flex: 1,
  },
  loadingSubtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    lineHeight: 19,
    color: '#525260',
  },
  skeletonRow: {
    flexDirection: 'row',
    gap: 10,
  },
  skeletonBarLong: {
    height: 12,
    flex: 2,
    borderRadius: 9999,
    backgroundColor: '#F0F0F4',
  },
  skeletonBarShort: {
    height: 12,
    flex: 1,
    borderRadius: 9999,
    backgroundColor: '#F0F0F4',
  },
  stateCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E6E6EC',
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    gap: 12,
    marginTop: 4,
  },
  iconCircleError: {
    width: 68,
    height: 68,
    borderRadius: 9999,
    backgroundColor: '#FEECEB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircleEmpty: {
    width: 68,
    height: 68,
    borderRadius: 9999,
    backgroundColor: '#EBF0FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stateTitle: {
    fontFamily: 'PlusJakartaSans_700Bold',
    fontSize: 20,
    lineHeight: 26,
    color: '#16161A',
    textAlign: 'center',
  },
  stateDescription: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    lineHeight: 19,
    color: '#525260',
    textAlign: 'center',
  },
  retryButton: {
    height: 44,
    borderRadius: 9999,
    backgroundColor: '#8A151B',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
    width: '100%',
  },
  clearButton: {
    height: 44,
    borderRadius: 9999,
    backgroundColor: '#3460DB',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
    width: '100%',
  },
  buttonPressed: {
    opacity: 0.85,
  },
  buttonText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    lineHeight: 20,
    color: '#FFFFFF',
  },
});
