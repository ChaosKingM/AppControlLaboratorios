import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { styles } from './LoginStyles';
import { useAuth } from '../../context/AuthContext';
import { useAccessibility } from '../../context/AccessibilityContext';
import Button from '../../components/common/Button';
import DefaultTextField from '../../components/common/TextField';
import HeroMarca from '../../components/LoginRegister/HeroMarca';
import AccountText from '../../components/LoginRegister/AccountText';
import Advice from '../../components/common/Advice';
import FormAlert from '../../components/common/FormAlert';
import { formatEmail, validateLoginForm } from '../../utils/validations';

export default function LoginScreen() {
  const [emailText, setEmailText] = useState('');
  const [passwordText, setPasswordText] = useState('');
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { signIn } = useAuth();
  const { colors, isDark } = useAccessibility();
  const screenBg = isDark ? colors.canvas : colors.card;

  const clearFieldError = (field) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
    if (apiError) {
      setApiError('');
    }
  };

  const handleEmailChange = (value) => {
    setEmailText(value);
    clearFieldError('email');
  };

  const handlePasswordChange = (value) => {
    setPasswordText(value);
    clearFieldError('password');
  };

  const login = async () => {
    const { isValid, errors: nextErrors } = validateLoginForm({
      email: emailText,
      password: passwordText,
    });

    setErrors(nextErrors);
    setApiError('');

    if (!isValid) {
      return;
    }

    setIsSubmitting(true);
    try {
      await signIn(formatEmail(emailText), passwordText);
    } catch (error) {
      if (error?.fieldErrors && Object.keys(error.fieldErrors).length > 0) {
        setErrors((prev) => ({ ...prev, ...error.fieldErrors }));
      }
      setApiError(error?.message || 'No se pudo iniciar sesión. Intenta de nuevo.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    // Contenedor principal adaptado al tema
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: screenBg }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* Contenedor rojo superior */}
      <HeroMarca
        titulo='Inicia sesión'
        subtitulo='Ingresa con tu correo institucional y contraseña.'
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.bodyContainer,
          { backgroundColor: screenBg, paddingBottom: Math.max(insets.bottom, 24) },
        ]}
        keyboardShouldPersistTaps='handled'
        showsVerticalScrollIndicator={false}
      >
        <DefaultTextField
          placeholder='nombre@utr.edu.mx'
          upTitle='Correo electrónico *'
          icono={<MaterialCommunityIcons name='email-outline' size={20} color={colors.secondary} />}
          text={emailText}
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
          text={passwordText}
          setText={handlePasswordChange}
          isError={Boolean(errors.password)}
          errorText={errors.password || ''}
          autoCapitalize='none'
          autoCorrect={false}
          autoComplete='password'
          returnKeyType='done'
        />

        <FormAlert message={apiError} type='error' />

        <Button
          title={isSubmitting ? 'Iniciando sesión...' : 'Iniciar sesión'}
          onPress={login}
          disabled={isSubmitting}
        />

        <AccountText
          questionText='¿No tienes cuenta?'
          redirectText='Crear cuenta →'
          action={() => navigation.navigate('Register')}
        />

        <Advice />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
