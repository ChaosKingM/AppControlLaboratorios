import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, Text } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { styles } from './AssignEquipmentStyles';
import { useAccessibility } from '../../context/AccessibilityContext';
import useAssignEquipment from '../../hooks/useAssignEquipment';
import AssignHeaderBar from '../../components/AssignEquipment/AssignHeaderBar';
import StationSummaryCard from '../../components/AssignEquipment/StationSummaryCard';
import AssignFormCard from '../../components/AssignEquipment/AssignFormCard';
import BottomSheetModal from '../../components/common/BottomSheetModal';

export default function AssignEquipmentScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const insets = useSafeAreaInsets();
  const { colors, scaleFont } = useAccessibility();

  const computer = route.params?.computer || null;
  const [assignedRecord, setAssignedRecord] = useState(null);

  const {
    materia,
    horasUso,
    errors,
    apiError,
    isSubmitting,
    canDecrement,
    canIncrement,
    handleMateriaChange,
    incrementHours,
    decrementHours,
    submitAssignment,
  } = useAssignEquipment(computer, {
    onSuccess: (assignment) => setAssignedRecord(assignment),
  });

  const handleGoBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('MainTabs', { screen: 'Laboratory' });
    }
  };

  const handleGoToMySession = () => {
    setAssignedRecord(null);
    navigation.navigate('MainTabs', { screen: 'MySession' });
  };

  return (
    <KeyboardAvoidingView
      style={[styles.screen, { backgroundColor: colors.canvas }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <AssignHeaderBar label='Laboratorios' onBack={handleGoBack} />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.content,
          { paddingBottom: Math.max(insets.bottom, 20) + 8 },
        ]}
        keyboardShouldPersistTaps='handled'
        showsVerticalScrollIndicator={false}
      >
        <Text
          style={[
            styles.pageTitle,
            { color: colors.text, fontSize: scaleFont(26) },
          ]}
        >
          Asigna tu equipo
        </Text>

        <StationSummaryCard computer={computer} />

        <AssignFormCard
          materia={materia}
          onChangeMateria={handleMateriaChange}
          materiaError={errors.materia || ''}
          horasUso={horasUso}
          horasError={errors.horasUso || ''}
          canDecrement={canDecrement}
          canIncrement={canIncrement}
          onDecrementHours={decrementHours}
          onIncrementHours={incrementHours}
          apiError={apiError}
          isSubmitting={isSubmitting}
          onSubmit={submitAssignment}
          onCancel={handleGoBack}
        />
      </ScrollView>

      <BottomSheetModal
        visible={Boolean(assignedRecord)}
        onClose={handleGoToMySession}
        variant='success'
        title='Equipo asignado'
        description={`Se te asignó ${assignedRecord?.pc || computer?.numeroInventario || 'el equipo'} correctamente. Puedes consultar o liberar tu sesión desde Mi sesión.`}
        primaryText='Ir a Mi sesión'
        showPrimaryArrow={true}
        onPrimaryPress={handleGoToMySession}
      />
    </KeyboardAvoidingView>
  );
}
