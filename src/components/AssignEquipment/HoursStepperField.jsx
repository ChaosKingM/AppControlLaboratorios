import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAccessibility } from '../../context/AccessibilityContext';
import { formatHoursLabel } from '../../utils/laboratory';

export default function HoursStepperField({
  label = 'Horas de uso *',
  hours = 2,
  canDecrement = true,
  canIncrement = true,
  onDecrement,
  onIncrement,
  errorText = '',
}) {
  const { colors, scaleFont } = useAccessibility();

  return (
    <View style={styles.container}>
      <Text
        style={[
          styles.label,
          { color: colors.secondary, fontSize: scaleFont(12) },
        ]}
      >
        {label}
      </Text>

      <View
        style={[
          styles.inputBox,
          {
            backgroundColor: colors.surface,
            borderColor: colors.outline,
          },
        ]}
      >
        <MaterialCommunityIcons
          name='clock-outline'
          size={20}
          color={colors.secondary}
        />

        <Text
          style={[
            styles.valueText,
            { color: colors.text, fontSize: scaleFont(14) },
          ]}
        >
          {formatHoursLabel(hours)}
        </Text>

        <View style={styles.stepperGroup}>
          <Pressable
            style={({ pressed }) => [
              styles.stepButton,
              !canDecrement && styles.stepButtonDisabled,
              pressed && canDecrement && styles.stepButtonPressed,
            ]}
            onPress={onDecrement}
            disabled={!canDecrement}
            accessibilityRole='button'
            accessibilityLabel='Disminuir horas de uso'
          >
            <MaterialCommunityIcons
              name='minus'
              size={18}
              color={canDecrement ? colors.accent : colors.disabledText}
            />
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.stepButton,
              !canIncrement && styles.stepButtonDisabled,
              pressed && canIncrement && styles.stepButtonPressed,
            ]}
            onPress={onIncrement}
            disabled={!canIncrement}
            accessibilityRole='button'
            accessibilityLabel='Aumentar horas de uso'
          >
            <MaterialCommunityIcons
              name='plus'
              size={18}
              color={canIncrement ? colors.accent : colors.disabledText}
            />
          </Pressable>
        </View>
      </View>

      {Boolean(errorText) && (
        <View style={[styles.errorContainer, { backgroundColor: colors.redFill }]}>
          <MaterialCommunityIcons
            name='close-circle-outline'
            size={18}
            color={colors.redDot}
          />
          <Text
            style={[
              styles.errorText,
              { color: colors.redText, fontSize: scaleFont(12) },
            ]}
          >
            {errorText}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 5,
    width: '100%',
  },
  label: {
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 16,
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    borderRadius: 14,
    paddingHorizontal: 14,
    borderWidth: 1,
    gap: 10,
  },
  valueText: {
    flex: 1,
    fontFamily: 'Inter_400Regular',
    lineHeight: 20,
  },
  stepperGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  stepButton: {
    width: 32,
    height: 32,
    borderRadius: 9999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepButtonDisabled: {
    opacity: 0.45,
  },
  stepButtonPressed: {
    opacity: 0.7,
  },
  errorContainer: {
    flexDirection: 'row',
    paddingVertical: 8,
    paddingHorizontal: 14,
    alignItems: 'center',
    gap: 8,
    borderRadius: 9999,
  },
  errorText: {
    flex: 1,
    fontFamily: 'Inter_400Regular',
    lineHeight: 18,
  },
});
