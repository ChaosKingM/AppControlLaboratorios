import {
  KeyboardAvoidingView,
  Platform,
  RefreshControl,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { styles } from './MySessionStyles';
import { useAccessibility } from '../../context/AccessibilityContext';
import useActiveSession from '../../hooks/useActiveSession';
import AppHeader from '../../components/common/AppHeader';
import AccessibilityFab from '../../components/common/AccessibilityFab';
import BottomSheetModal from '../../components/common/BottomSheetModal';
import LaboratoryStateView from '../../components/Laboratory/LaboratoryStateView';
import ActiveStationCard from '../../components/Session/ActiveStationCard';
import ReleaseEquipmentCard from '../../components/Session/ReleaseEquipmentCard';
import EmptySessionView from '../../components/Session/EmptySessionView';

export default function MySessionScreen() {
  const navigation = useNavigation();
  const { colors, scaleFont } = useAccessibility();

  const {
    assignment,
    isLoading,
    isRefreshing,
    loadError,
    reportFailure,
    selectedPreset,
    failureDescription,
    fieldError,
    releaseError,
    isReleasing,
    showConfirmModal,
    setShowConfirmModal,
    showSuccessModal,
    setShowSuccessModal,
    toggleReportFailure,
    selectFailurePreset,
    handleDescriptionChange,
    requestRelease,
    confirmRelease,
    reload,
    refresh,
  } = useActiveSession();

  const handleGoToLaboratories = () => {
    setShowSuccessModal(false);
    navigation.navigate('Laboratory');
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.canvas }]}>
      <AppHeader />

      <KeyboardAvoidingView
        style={styles.scrollView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps='handled'
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={refresh}
              tintColor={colors.primary}
              colors={[colors.primary]}
            />
          }
        >
          {isLoading || loadError ? (
            <LaboratoryStateView
              isLoading={isLoading}
              error={loadError}
              onRetry={reload}
              loadingTitle='Cargando sesión…'
              loadingSubtitle='Consultando tu equipo asignado.'
            />
          ) : !assignment ? (
            <EmptySessionView onExploreLabs={handleGoToLaboratories} />
          ) : (
            <>
              <Text
                style={[
                  styles.pageTitle,
                  { color: colors.text, fontSize: scaleFont(24) },
                ]}
              >
                Mi sesión activa
              </Text>

              <ActiveStationCard assignment={assignment} />

              <ReleaseEquipmentCard
                reportFailure={reportFailure}
                selectedPreset={selectedPreset}
                failureDescription={failureDescription}
                fieldError={fieldError}
                releaseError={releaseError}
                isReleasing={isReleasing}
                onToggleReportFailure={toggleReportFailure}
                onSelectPreset={selectFailurePreset}
                onChangeDescription={handleDescriptionChange}
                onPressRelease={requestRelease}
              />
            </>
          )}
        </ScrollView>
      </KeyboardAvoidingView>

      <AccessibilityFab />

      <BottomSheetModal
        visible={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        dismissOnBackdrop={true}
        variant='danger'
        iconName='logout'
        title={`¿Liberar ${assignment?.pc || 'equipo'}?`}
        description='Revisa que tus periféricos estén completos. Si reportaste una falla, se enviará junto con la liberación.'
        primaryText='Confirmar liberación'
        onPrimaryPress={confirmRelease}
        secondaryText='Cancelar'
        onSecondaryPress={() => setShowConfirmModal(false)}
      />

      <BottomSheetModal
        visible={showSuccessModal}
        onClose={handleGoToLaboratories}
        variant='success'
        title='Equipo liberado'
        description='Tu sesión finalizó correctamente y la estación vuelve a estar disponible.'
        primaryText='Volver a laboratorios'
        showPrimaryArrow={true}
        onPrimaryPress={handleGoToLaboratories}
      />
    </View>
  );
}
