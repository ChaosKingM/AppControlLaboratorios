import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAccessibility } from '../../context/AccessibilityContext';
import DefaultTextField from '../common/TextField';
import Button from '../common/Button';
import FormAlert from '../common/FormAlert';
import HoursStepperField from './HoursStepperField';

export default function AssignFormCard({
  materia,
  onChangeMateria,
  materiaError = '',
  horasUso,
  horasError = '',
  canDecrement,
  canIncrement,
  onDecrementHours,
  onIncrementHours,
  apiError = '',
  isSubmitting = false,
  onSubmit,
  onCancel,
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
      <DefaultTextField
        upTitle='Materia *'
        placeholder='Desarrollo Web'
        icono={
          <MaterialCommunityIcons
            name='book-outline'
            size={20}
            color={colors.secondary}
          />
        }
        text={materia}
        setText={onChangeMateria}
        isError={Boolean(materiaError)}
        errorText={materiaError}
        autoCapitalize='sentences'
        returnKeyType='done'
      />

      <HoursStepperField
        hours={horasUso}
        canDecrement={canDecrement}
        canIncrement={canIncrement}
        onDecrement={onDecrementHours}
        onIncrement={onIncrementHours}
        errorText={horasError}
      />

      <FormAlert message={apiError} type='error' />

      <Button
        title={isSubmitting ? 'Confirmando...' : 'Confirmar asignación'}
        onPress={onSubmit}
        disabled={isSubmitting}
        style={[styles.primaryButton, { backgroundColor: colors.primary }]}
      />

      <Pressable
        style={({ pressed }) => [
          styles.secondaryButton,
          { backgroundColor: colors.disabledFill },
          pressed && styles.buttonPressed,
        ]}
        onPress={onCancel}
        disabled={isSubmitting}
        accessibilityRole='button'
      >
        <Text
          style={[
            styles.secondaryButtonText,
            { color: colors.secondary, fontSize: scaleFont(14) },
          ]}
        >
          Volver
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    borderRadius: 24,
    borderWidth: 1,
    padding: 20,
    gap: 14,
  },
  primaryButton: {
    height: 48,
  },
  secondaryButton: {
    height: 44,
    borderRadius: 9999,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  secondaryButtonText: {
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 20,
  },
  buttonPressed: {
    opacity: 0.85,
  },
});
