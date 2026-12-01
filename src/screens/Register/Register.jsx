import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { styles } from './RegisterStyles';
import { registerRequest } from '../../services/auth';
import { useAccessibility } from '../../context/AccessibilityContext';
import HeroMarca from '../../components/LoginRegister/HeroMarca';
import DefaultTextField from '../../components/common/TextField';
import Button from '../../components/common/Button';
import AccountText from '../../components/LoginRegister/AccountText';
import FormAlert from '../../components/common/FormAlert';
import BottomSheetModal from '../../components/common/BottomSheetModal';
import { formatEmail, validateRegisterForm } from '../../utils/validations';

export default function RegisterScreen() {
  const [fullName, setFullName] = useState('');
  const [matricula, setMatricula] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { colors, isDark } = useAccessibility();
  const screenBg = isDark ? colors.canvas : colors.card;

  const handleGoToLogin = () => {
    setShowSuccessModal(false);
    navigation.navigate('Login');
  };

  const clearFieldError = (field) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
    if (apiError) {
      setApiError('');
    }
  };

  const handleFullNameChange = (value) => {
    setFullName(value);
    clearFieldError('fullName');
  };

  const handleMatriculaChange = (value) => {
    setMatricula(value);
    clearFieldError('matricula');
  };

  const handleEmailChange = (value) => {
    setEmail(value);
    clearFieldError('email');
  };

  const handlePasswordChange = (value) => {
    setPassword(value);
    clearFieldError('password');
    clearFieldError('confirmPassword');
  };

  const handleConfirmPasswordChange = (value) => {
    setConfirmPassword(value);
    clearFieldError('confirmPassword');
  };

  const register = async () => {
    const { isValid, errors: nextErrors } = validateRegisterForm({
      fullName,
      matricula,
      email,
      password,
      confirmPassword,
    });

    setErrors(nextErrors);
    setApiError('');

    if (!isValid) {
      return;
    }

    setIsSubmitting(true);
    try {
      await registerRequest({
        nombre: fullName.trim(),
        matricula: matricula.trim(),
        email: formatEmail(email),
        password,
      });

      setShowSuccessModal(true);
    } catch (error) {
      if (error?.fieldErrors && Object.keys(error.fieldErrors).length > 0) {
        setErrors((prev) => ({ ...prev, ...error.fieldErrors }));
      }
      setApiError(error?.message || 'No se pudo completar el registro. Intenta de nuevo.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: screenBg }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* Contenedor rojo superior */}
      <HeroMarca
        titulo='Crea tu cuenta'
        subtitulo='Regístrate para utilizar los laboratorios.'
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.bodyContainer,
          { backgroundColor: screenBg, paddingBottom: Math.max(insets.bottom, 16) + 8 },
        ]}
        keyboardShouldPersistTaps='handled'
        showsVerticalScrollIndicator={false}
      >
        <DefaultTextField
          placeholder='Ej. Luis Gómez'
          upTitle='Nombre completo *'
          icono={<MaterialCommunityIcons name='account-outline' size={20} color={colors.secondary} />}
          text={fullName}
          setText={handleFullNameChange}
          isError={Boolean(errors.fullName)}
          errorText={errors.fullName || ''}
          autoCapitalize='words'
          autoComplete='name'
          returnKeyType='next'
        />

        <DefaultTextField
          placeholder='23001234'
          upTitle='Matrícula *'
          icono={
            <MaterialCommunityIcons
              name='badge-account-horizontal-outline'
              size={20}
              color={colors.secondary}
            />
          }
          text={matricula}
          setText={handleMatriculaChange}
          isError={Boolean(errors.matricula)}
          errorText={errors.matricula || ''}
          autoCapitalize='characters'
          autoCorrect={false}
          returnKeyType='next'
        />

        <DefaultTextField
          placeholder='nombre@utr.edu.mx'
          upTitle='Correo institucional *'
          icono={<MaterialCommunityIcons name='email-outline' size={20} color={colors.secondary} />}
          text={email}
          setText={handleEmailChange}
          isError={Boolean(errors.email)}
          errorText={errors.email || ''}
          keyboardType='email-address'
          autoCapitalize='none'
          autoCorrect={false}
          autoComplete='email'
          returnKeyType='next'
        />

        <DefaultTextField
          placeholder='••••••••'
          upTitle='Contraseña *'
          icono={<MaterialCommunityIcons name='lock-outline' size={20} color={colors.secondary} />}
          isPassword={true}
          text={password}
          setText={handlePasswordChange}
          isError={Boolean(errors.password)}
          errorText={errors.password || ''}
          autoCapitalize='none'
          autoCorrect={false}
          autoComplete='new-password'
          returnKeyType='next'
        />

        <DefaultTextField
          placeholder='Repite tu contraseña'
          upTitle='Confirmar contraseña *'
          icono={<MaterialCommunityIcons name='lock-outline' size={20} color={colors.secondary} />}
          isPassword={true}
          text={confirmPassword}
          setText={handleConfirmPasswordChange}
          isError={Boolean(errors.confirmPassword)}
          errorText={errors.confirmPassword || ''}
          autoCapitalize='none'
          autoCorrect={false}
          autoComplete='new-password'
          returnKeyType='done'
        />

        <FormAlert message={apiError} type='error' />

        <Button
          title={isSubmitting ? 'Creando cuenta...' : 'Crear cuenta'}
          onPress={register}
          style={styles.submitButton}
          disabled={isSubmitting}
        />

        <AccountText
          questionText='¿Ya tienes cuenta?'
          redirectText='Ya tengo cuenta →'
          action={() => navigation.navigate('Login')}
        />
      </ScrollView>

      <BottomSheetModal
        visible={showSuccessModal}
        onClose={handleGoToLogin}
        variant='success'
        title='Cuenta creada'
        description='Tu registro se completó correctamente. Ya puedes iniciar sesión con tu correo institucional y contraseña.'
        primaryText='Ir a iniciar sesión'
        showPrimaryArrow={true}
        onPrimaryPress={handleGoToLogin}
      />
    </KeyboardAvoidingView>
  );
}
