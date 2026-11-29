import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { styles } from './LoginStyles';
import { probarClienteHTTP } from '../../services/testApi';
import Button from '../../components/common/Button';
import DefaultTextField from '../../components/common/TextField';
import HeroMarca from '../../components/LoginRegister/HeroMarca';
import AccountText from '../../components/LoginRegister/AccountText';
import Advice from '../../components/common/Advice';
import { formatEmail, validateLoginForm } from '../../utils/validations';

export default function LoginScreen() {
  const [emailText, setEmailText] = useState('');
  const [passwordText, setPasswordText] = useState('');
  const [errors, setErrors] = useState({});

  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  const clearFieldError = (field) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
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

  const login = () => {
    const { isValid, errors: nextErrors } = validateLoginForm({
      email: emailText,
      password: passwordText,
    });

    setErrors(nextErrors);
    if (!isValid) {
      return;
    }

    probarClienteHTTP(formatEmail(emailText), passwordText);
  };

  return (
    // Contenedor blanco
    <KeyboardAvoidingView
      style={styles.container}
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
          { paddingBottom: Math.max(insets.bottom, 24) },
        ]}
        keyboardShouldPersistTaps='handled'
        showsVerticalScrollIndicator={false}
      >
        <DefaultTextField
          placeholder='nombre@utr.edu.mx'
          upTitle='Correo electrónico *'
          icono={<MaterialCommunityIcons name='email-outline' size={20} color='#525260' />}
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
          icono={<MaterialCommunityIcons name='lock-outline' size={20} color='#525260' />}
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

        <Button title='Iniciar sesión' onPress={login} />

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
