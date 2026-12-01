import { useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAccessibility } from '../../context/AccessibilityContext';
import {
  COMPUTER_EDIT_STATUS_OPTIONS,
  COMPUTER_PERIPHERAL_OPTIONS,
} from '../../utils/admin';
import { validateEditComputerForm } from '../../utils/validations';
import DefaultTextField from '../common/TextField';
import FormAlert from '../common/FormAlert';
import SelectField from './SelectField';
import FilterSelectModal from '../Laboratory/FilterSelectModal';

export default function EditComputerModal({
  visible = false,
  computer = null,
  labOptions = [],
  isSaving = false,
  onSave,
  onClose,
}) {
  const insets = useSafeAreaInsets();
  const { colors, scaleFont } = useAccessibility();

  const [laboratorio, setLaboratorio] = useState('');
  const [especificaciones, setEspecificaciones] = useState('');
  const [perifericos, setPerifericos] = useState([]);
  const [estatus, setEstatus] = useState('DISPONIBLE');
  const [showLabPicker, setShowLabPicker] = useState(false);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');

  const isOccupied = computer?.estatus === 'OCUPADA';

  useEffect(() => {
    if (visible && computer) {
      setLaboratorio(computer.laboratorio || 'Lab-A');
      setEspecificaciones(computer.especificaciones || '');
      setPerifericos(
        Array.isArray(computer.perifericosIncluidos)
          ? [...computer.perifericosIncluidos]
          : [...COMPUTER_PERIPHERAL_OPTIONS]
      );
      setEstatus(
        computer.estatus === 'MANTENIMIENTO' ? 'MANTENIMIENTO' : 'DISPONIBLE'
      );
      setErrors({});
      setApiError('');
    }
  }, [visible, computer]);

  const togglePeripheral = (item) => {
    setPerifericos((prev) =>
      prev.includes(item) ? prev.filter((p) => p !== item) : [...prev, item]
    );
  };

  const handleSubmit = async () => {
    const nextStatus = isOccupied ? '' : estatus;
    const { isValid, errors: nextErrors } = validateEditComputerForm({
      laboratorio,
      especificaciones,
      estatus: nextStatus,
    });

    setErrors(nextErrors);
    setApiError('');
    if (!isValid) return;

    const payload = {
      laboratorio: laboratorio.trim(),
      especificaciones: especificaciones.trim(),
      perifericosIncluidos: perifericos,
    };
    if (!isOccupied) {
      payload.estatus = estatus;
    }

    const result = await onSave?.(computer.id, payload);
    if (result && !result.ok && result.message) {
      if (result.fieldErrors && Object.keys(result.fieldErrors).length > 0) {
        setErrors((prev) => ({ ...prev, ...result.fieldErrors }));
      }
      setApiError(result.message);
    }
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType='slide'
      statusBarTranslucent={true}
      onRequestClose={() => !isSaving && onClose?.()}
    >
      <KeyboardAvoidingView
        style={styles.backdrop}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <Pressable
          style={styles.backdropTouchArea}
          onPress={() => !isSaving && onClose?.()}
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

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps='handled'
            contentContainerStyle={styles.scrollContent}
          >
            <View style={[styles.iconBadge, { backgroundColor: colors.royal }]}>
              <MaterialCommunityIcons
                name='pencil-outline'
                size={24}
                color={colors.accent}
              />
            </View>

            <Text
              style={[styles.title, { color: colors.text, fontSize: scaleFont(20) }]}
            >
              Editar {computer?.numeroInventario || 'computadora'}
            </Text>

            <SelectField
              label='Laboratorio *'
              value={laboratorio}
              placeholder='Selecciona un laboratorio'
              onPress={() => setShowLabPicker(true)}
              errorText={errors.laboratorio || ''}
            />

            <DefaultTextField
              upTitle='Especificaciones técnicas *'
              placeholder='Core i7 · 16 GB RAM · SSD 512 GB'
              text={especificaciones}
              setText={(val) => {
                setEspecificaciones(val);
                if (errors.especificaciones) {
                  setErrors((prev) => ({ ...prev, especificaciones: '' }));
                }
                setApiError('');
              }}
              isError={Boolean(errors.especificaciones)}
              errorText={errors.especificaciones || ''}
              style={{
                fontFamily: 'JetBrainsMono_500Medium',
                color: colors.text,
                fontSize: scaleFont(13),
                flex: 1,
              }}
            />

            <View style={styles.group}>
              <Text
                style={[
                  styles.groupLabel,
                  { color: colors.secondary, fontSize: scaleFont(12) },
                ]}
              >
                Periféricos incluidos
              </Text>
              <View style={styles.chipsWrap}>
                {COMPUTER_PERIPHERAL_OPTIONS.map((item) => {
                  const isSelected = perifericos.includes(item);
                  return (
                    <Pressable
                      key={item}
                      style={({ pressed }) => [
                        styles.chip,
                        isSelected
                          ? {
                              backgroundColor: colors.royal,
                              borderColor: colors.accent,
                            }
                          : {
                              backgroundColor: colors.surface,
                              borderColor: colors.outline,
                            },
                        pressed && styles.pressed,
                      ]}
                      onPress={() => togglePeripheral(item)}
                      accessibilityRole='checkbox'
                      accessibilityState={{ checked: isSelected }}
                    >
                      {isSelected && (
                        <MaterialCommunityIcons
                          name='check'
                          size={14}
                          color={colors.accent}
                        />
                      )}
                      <Text
                        style={[
                          styles.chipText,
                          {
                            color: isSelected ? colors.accent : colors.secondary,
                            fontSize: scaleFont(12),
                          },
                        ]}
                      >
                        {item}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            <View style={styles.group}>
              <Text
                style={[
                  styles.groupLabel,
                  { color: colors.secondary, fontSize: scaleFont(12) },
                ]}
              >
                Estatus del equipo
              </Text>

              {isOccupied ? (
                <View
                  style={[
                    styles.occupiedHint,
                    { backgroundColor: colors.redFill, borderColor: colors.redDot },
                  ]}
                >
                  <MaterialCommunityIcons
                    name='information-outline'
                    size={16}
                    color={colors.redText}
                  />
                  <Text
                    style={[
                      styles.occupiedHintText,
                      { color: colors.redText, fontSize: scaleFont(12) },
                    ]}
                  >
                    El equipo está en uso actualmente. Libera la sesión desde Monitor para cambiar su estatus.
                  </Text>
                </View>
              ) : (
                <View style={styles.statusRow}>
                  {COMPUTER_EDIT_STATUS_OPTIONS.map((opt) => {
                    const isSelected = estatus === opt.value;
                    const isDisp = opt.value === 'DISPONIBLE';
                    const activeBg = isDisp ? colors.greenFill : colors.amberFill;
                    const activeColor = isDisp ? colors.greenText : colors.amberText;

                    return (
                      <Pressable
                        key={opt.value}
                        style={({ pressed }) => [
                          styles.statusOption,
                          isSelected
                            ? { backgroundColor: activeBg, borderColor: activeColor }
                            : {
                                backgroundColor: colors.surface,
                                borderColor: colors.outline,
                              },
                          pressed && styles.pressed,
                        ]}
                        onPress={() => setEstatus(opt.value)}
                        accessibilityRole='radio'
                        accessibilityState={{ checked: isSelected }}
                      >
                        <Text
                          style={[
                            styles.statusOptionText,
                            {
                              color: isSelected ? activeColor : colors.secondary,
                              fontSize: scaleFont(11),
                            },
                          ]}
                        >
                          {opt.label}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              )}
            </View>

            <FormAlert message={apiError} type='error' />

            <View style={styles.actionsWrap}>
              <Pressable
                style={({ pressed }) => [
                  styles.primaryBtn,
                  { backgroundColor: colors.primary },
                  isSaving && styles.disabled,
                  pressed && !isSaving && styles.pressed,
                ]}
                onPress={handleSubmit}
                disabled={isSaving}
                accessibilityRole='button'
              >
                <Text style={[styles.primaryBtnText, { fontSize: scaleFont(14) }]}>
                  {isSaving ? 'Guardando...' : 'Guardar cambios'}
                </Text>
              </Pressable>

              <Pressable
                style={({ pressed }) => [
                  styles.secondaryBtn,
                  { backgroundColor: colors.disabledFill },
                  pressed && styles.pressed,
                ]}
                onPress={onClose}
                disabled={isSaving}
                accessibilityRole='button'
              >
                <Text
                  style={[
                    styles.secondaryBtnText,
                    { color: colors.secondary, fontSize: scaleFont(14) },
                  ]}
                >
                  Cancelar
                </Text>
              </Pressable>
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>

      <FilterSelectModal
        visible={showLabPicker}
        title='Seleccionar laboratorio'
        options={labOptions}
        selectedValue={laboratorio}
        onSelect={(val) => {
          setLaboratorio(val);
          if (errors.laboratorio) setErrors((prev) => ({ ...prev, laboratorio: '' }));
        }}
        onClose={() => setShowLabPicker(false)}
      />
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
    maxHeight: '88%',
    shadowColor: '#16161A',
    shadowOffset: { width: 0, height: -6 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 16,
  },
  handleWrap: {
    width: '100%',
    alignItems: 'center',
    paddingBottom: 10,
  },
  handleBar: {
    width: 36,
    height: 4,
    borderRadius: 9999,
  },
  scrollContent: {
    gap: 14,
    paddingBottom: 8,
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
  group: {
    gap: 6,
  },
  groupLabel: {
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 16,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 9999,
    borderWidth: 1,
  },
  chipText: {
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 16,
  },
  statusRow: {
    flexDirection: 'row',
    gap: 8,
  },
  statusOption: {
    flex: 1,
    height: 38,
    borderRadius: 9999,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  statusOptionText: {
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 15,
  },
  occupiedHint: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
  },
  occupiedHintText: {
    flex: 1,
    fontFamily: 'Inter_400Regular',
    lineHeight: 17,
  },
  actionsWrap: {
    paddingTop: 4,
    gap: 10,
  },
  primaryBtn: {
    height: 48,
    borderRadius: 9999,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
  },
  primaryBtnText: {
    fontFamily: 'Inter_600SemiBold',
    color: '#FFFFFF',
    lineHeight: 20,
  },
  secondaryBtn: {
    height: 44,
    borderRadius: 9999,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
  },
  secondaryBtnText: {
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 20,
  },
  pressed: {
    opacity: 0.85,
  },
  disabled: {
    opacity: 0.65,
  },
});
