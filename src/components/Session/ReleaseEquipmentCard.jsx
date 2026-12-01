import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAccessibility } from '../../context/AccessibilityContext';
import { FAILURE_PRESETS } from '../../utils/validations';
import FormAlert from '../common/FormAlert';

export default function ReleaseEquipmentCard({
  reportFailure = false,
  selectedPreset = '',
  failureDescription = '',
  fieldError = '',
  releaseError = '',
  isReleasing = false,
  onToggleReportFailure,
  onSelectPreset,
  onChangeDescription,
  onPressRelease,
}) {
  const { colors, scaleFont } = useAccessibility();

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
      <Pressable
        style={({ pressed }) => [
          styles.checkboxRow,
          { backgroundColor: reportFailure ? colors.rose : colors.surface },
          pressed && styles.pressed,
        ]}
        onPress={onToggleReportFailure}
        accessibilityRole='checkbox'
        accessibilityState={{ checked: reportFailure }}
      >
        <View
          style={[
            styles.checkboxBox,
            reportFailure
              ? { backgroundColor: colors.primary, borderColor: colors.primary }
              : { backgroundColor: colors.card, borderColor: colors.outline },
          ]}
        >
          {reportFailure && (
            <MaterialCommunityIcons name='check' size={14} color='#FFFFFF' />
          )}
        </View>
        <Text
          style={[
            styles.checkboxLabel,
            { color: colors.text, fontSize: scaleFont(14) },
          ]}
        >
          Reportar una falla
        </Text>
      </Pressable>

      {reportFailure && (
        <View style={styles.failureSection}>
          <Text
            style={[
              styles.helperLabel,
              { color: colors.secondary, fontSize: scaleFont(11) },
            ]}
          >
            Motivo de falla (selecciona o elige Otro para escribir)
          </Text>

          <View style={styles.chipsWrap}>
            {FAILURE_PRESETS.map((preset) => {
              const isSelected = selectedPreset === preset.id;
              return (
                <Pressable
                  key={preset.id}
                  style={({ pressed }) => [
                    styles.chip,
                    isSelected
                      ? {
                          backgroundColor: colors.rose,
                          borderColor: colors.primaryOnSoft,
                        }
                      : {
                          backgroundColor: colors.surface,
                          borderColor: colors.outline,
                        },
                    pressed && styles.pressed,
                  ]}
                  onPress={() => onSelectPreset?.(preset.id)}
                  accessibilityRole='button'
                  accessibilityState={{ selected: isSelected }}
                >
                  {isSelected && (
                    <MaterialCommunityIcons
                      name='check'
                      size={13}
                      color={colors.primaryOnSoft}
                    />
                  )}
                  <Text
                    style={[
                      styles.chipLabel,
                      {
                        color: isSelected ? colors.primaryOnSoft : colors.secondary,
                        fontSize: scaleFont(11),
                      },
                      isSelected && styles.chipLabelSelected,
                    ]}
                  >
                    {preset.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <Text
            style={[
              styles.inputLabel,
              { color: colors.secondary, fontSize: scaleFont(12) },
            ]}
          >
            Descripción de la falla *
          </Text>

          <View
            style={[
              styles.textAreaBox,
              {
                backgroundColor: colors.surface,
                borderColor: fieldError ? colors.redDot : colors.outline,
              },
            ]}
          >
            <TextInput
              value={failureDescription}
              onChangeText={onChangeDescription}
              placeholder='Ej. El teclado no reconoce algunas teclas.'
              placeholderTextColor='#8E8E9E'
              multiline={true}
              numberOfLines={3}
              textAlignVertical='top'
              style={[
                styles.textArea,
                { color: colors.text, fontSize: scaleFont(13) },
              ]}
            />
          </View>

          {Boolean(fieldError) && (
            <View style={[styles.errorPill, { backgroundColor: colors.redFill }]}>
              <MaterialCommunityIcons
                name='close-circle-outline'
                size={18}
                color={colors.redDot}
              />
              <Text
                style={[
                  styles.errorPillText,
                  { color: colors.redText, fontSize: scaleFont(12) },
                ]}
              >
                {fieldError}
              </Text>
            </View>
          )}
        </View>
      )}

      <FormAlert message={releaseError} type='error' />

      <Pressable
        style={({ pressed }) => [
          styles.releaseButton,
          { backgroundColor: colors.primary },
          isReleasing && styles.disabled,
          pressed && !isReleasing && styles.pressed,
        ]}
        onPress={onPressRelease}
        disabled={isReleasing}
        accessibilityRole='button'
        accessibilityState={{ disabled: isReleasing }}
      >
        <Text style={[styles.releaseButtonText, { fontSize: scaleFont(14) }]}>
          {isReleasing ? 'Liberando equipo...' : 'Liberar equipo'}
        </Text>
        <MaterialCommunityIcons
          name='check-circle-outline'
          size={18}
          color='#FFFFFF'
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    borderRadius: 24,
    borderWidth: 1,
    paddingHorizontal: 18,
    paddingVertical: 14,
    gap: 10,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 14,
    width: '100%',
  },
  checkboxBox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxLabel: {
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 20,
  },
  failureSection: {
    width: '100%',
    gap: 8,
  },
  helperLabel: {
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 15,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    width: '100%',
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 9999,
    borderWidth: 1,
  },
  chipLabel: {
    fontFamily: 'Inter_400Regular',
    lineHeight: 15,
  },
  chipLabelSelected: {
    fontFamily: 'Inter_600SemiBold',
  },
  inputLabel: {
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 16,
    marginTop: 2,
  },
  textAreaBox: {
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 10,
    minHeight: 72,
    width: '100%',
  },
  textArea: {
    fontFamily: 'Inter_400Regular',
    lineHeight: 18,
    minHeight: 52,
  },
  errorPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 9999,
  },
  errorPillText: {
    flex: 1,
    fontFamily: 'Inter_400Regular',
    lineHeight: 18,
  },
  releaseButton: {
    height: 44,
    borderRadius: 9999,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    width: '100%',
  },
  releaseButtonText: {
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 20,
    color: '#FFFFFF',
  },
  pressed: {
    opacity: 0.85,
  },
  disabled: {
    opacity: 0.7,
  },
});
