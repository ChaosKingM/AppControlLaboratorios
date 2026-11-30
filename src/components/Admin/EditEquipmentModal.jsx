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
  EQUIPMENT_STATUS_OPTIONS,
  EQUIPMENT_TYPE_OPTIONS,
} from '../../utils/admin';
import { validateEditEquipmentForm } from '../../utils/validations';
import DefaultTextField from '../common/TextField';
import FormAlert from '../common/FormAlert';
import SelectField from './SelectField';
import FilterSelectModal from '../Laboratory/FilterSelectModal';

export default function EditEquipmentModal({
  visible = false,
  equipment = null,
  labOptions = [],
  isSaving = false,
  onSave,
  onClose,
}) {
  const insets = useSafeAreaInsets();
  const { colors, scaleFont } = useAccessibility();

  const [tipo, setTipo] = useState(EQUIPMENT_TYPE_OPTIONS[0].value);
  const [numeroSerie, setNumeroSerie] = useState('');
  const [laboratorio, setLaboratorio] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [estatus, setEstatus] = useState('DISPONIBLE');
  const [openPicker, setOpenPicker] = useState(null); // 'type' | 'lab' | null
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');

  useEffect(() => {
    if (visible && equipment) {
      setTipo(equipment.tipo || EQUIPMENT_TYPE_OPTIONS[0].value);
      setNumeroSerie(equipment.numeroSerie || '');
      setLaboratorio(equipment.laboratorio || 'Lab-A');
      setDescripcion(equipment.descripcion || '');
      setEstatus(equipment.estatus || 'DISPONIBLE');
      setErrors({});
      setApiError('');
    }
  }, [visible, equipment]);

  const statusColors = {
    DISPONIBLE: { bg: colors.greenFill, text: colors.greenText },
    EN_USO: { bg: colors.royal, text: colors.accent },
    MANTENIMIENTO: { bg: colors.amberFill, text: colors.amberText },
    BAJA: { bg: colors.redFill, text: colors.redText },
  };

  const handleSubmit = async () => {
    const { isValid, errors: nextErrors } = validateEditEquipmentForm({
      tipo,
      numeroSerie,
      laboratorio,
      estatus,
    });

    setErrors(nextErrors);
    setApiError('');
    if (!isValid) return;

    const payload = {
      tipo: tipo.trim(),
      numeroSerie: numeroSerie.trim(),
      laboratorio: laboratorio.trim(),
      descripcion: descripcion.trim(),
      estatus,
    };

    const result = await onSave?.(equipment.id, payload);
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
                name='tune-variant'
                size={24}
                color={colors.accent}
              />
            </View>

            <Text
              style={[styles.title, { color: colors.text, fontSize: scaleFont(20) }]}
            >
              Editar periférico
            </Text>

            <SelectField
              label='Tipo de equipo *'
              value={tipo}
              placeholder='Selecciona el tipo'
              onPress={() => setOpenPicker('type')}
              errorText={errors.tipo || ''}
            />

            <DefaultTextField
              upTitle='Número de serie *'
              placeholder='PROY-2026-001'
              text={numeroSerie}
              setText={(val) => {
                setNumeroSerie(val);
                if (errors.numeroSerie) setErrors((prev) => ({ ...prev, numeroSerie: '' }));
                setApiError('');
              }}
              isError={Boolean(errors.numeroSerie)}
              errorText={errors.numeroSerie || ''}
              autoCapitalize='characters'
              autoCorrect={false}
              style={{
                fontFamily: 'JetBrainsMono_500Medium',
                color: colors.text,
                fontSize: scaleFont(13),
                flex: 1,
              }}
            />

            <SelectField
              label='Laboratorio *'
              value={laboratorio}
              placeholder='Selecciona un laboratorio'
              onPress={() => setOpenPicker('lab')}
              errorText={errors.laboratorio || ''}
            />

            <DefaultTextField
              upTitle='Descripción'
              placeholder='Notas o ubicación del equipo (opcional)'
              text={descripcion}
              setText={(val) => {
                setDescripcion(val);
                setApiError('');
              }}
              style={{
                fontFamily: 'Inter_400Regular',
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
                Estatus *
              </Text>

              <View style={styles.statusGrid}>
                {EQUIPMENT_STATUS_OPTIONS.map((opt) => {
                  const isSelected = estatus === opt.value;
                  const tone = statusColors[opt.value] || statusColors.DISPONIBLE;
                  return (
                    <Pressable
                      key={opt.value}
                      style={({ pressed }) => [
                        styles.statusOption,
                        isSelected
                          ? { backgroundColor: tone.bg, borderColor: tone.text }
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
                            color: isSelected ? tone.text : colors.secondary,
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
        visible={openPicker === 'type'}
        title='Tipo de equipo'
        options={EQUIPMENT_TYPE_OPTIONS}
        selectedValue={tipo}
        onSelect={(val) => {
          setTipo(val);
          if (errors.tipo) setErrors((prev) => ({ ...prev, tipo: '' }));
        }}
        onClose={() => setOpenPicker(null)}
      />

      <FilterSelectModal
        visible={openPicker === 'lab'}
        title='Seleccionar laboratorio'
        options={labOptions}
        selectedValue={laboratorio}
        onSelect={(val) => {
          setLaboratorio(val);
          if (errors.laboratorio) setErrors((prev) => ({ ...prev, laboratorio: '' }));
        }}
        onClose={() => setOpenPicker(null)}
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
    maxHeight: '90%',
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
    gap: 12,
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
  statusGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  statusOption: {
    width: '48%',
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
