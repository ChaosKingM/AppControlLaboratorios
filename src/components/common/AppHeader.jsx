import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import { useAccessibility } from '../../context/AccessibilityContext';
import BottomSheetModal from './BottomSheetModal';

export default function AppHeader({
  badgeText = 'UTR',
  title = 'UTR / Laboratorios',
  subtitle,
  showLogout = true,
}) {
  const { user, logout } = useAuth();
  const { colors, scaleFont } = useAccessibility();
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const resolvedSubtitle =
    subtitle ?? `${user?.nombre || 'Usuario'} · ${user?.rol || 'USER'}`;

  const handleConfirmLogout = async () => {
    setShowLogoutModal(false);
    await logout();
  };

  return (
    <>
      <SafeAreaView edges={['top']} style={[styles.safeArea, { backgroundColor: colors.card }]}>
        <View style={styles.row}>
          <View style={styles.left}>
            <View style={[styles.badge, { backgroundColor: colors.rose }]}>
              <Text style={[styles.badgeText, { color: colors.primaryOnSoft, fontSize: scaleFont(11) }]}>
                {badgeText}
              </Text>
            </View>
            <View style={styles.textWrap}>
              <Text style={[styles.title, { color: colors.text, fontSize: scaleFont(15) }]} numberOfLines={1}>
                {title}
              </Text>
              <Text style={[styles.subtitle, { color: colors.secondary, fontSize: scaleFont(12) }]} numberOfLines={1}>
                {resolvedSubtitle}
              </Text>
            </View>
          </View>

          {showLogout && (
            <Pressable
              style={({ pressed }) => [
                styles.logoutButton,
                { backgroundColor: colors.rose },
                pressed && styles.logoutButtonPressed,
              ]}
              onPress={() => setShowLogoutModal(true)}
              accessibilityRole='button'
              accessibilityLabel='Cerrar sesión'
            >
              <MaterialCommunityIcons name='logout' size={16} color={colors.primaryOnSoft} />
              <Text style={[styles.logoutText, { color: colors.primaryOnSoft, fontSize: scaleFont(12) }]}>
                Salir
              </Text>
            </Pressable>
          )}
        </View>
        <View style={[styles.divider, { backgroundColor: colors.divider }]} />
      </SafeAreaView>

      {showLogout && (
        <BottomSheetModal
          visible={showLogoutModal}
          onClose={() => setShowLogoutModal(false)}
          dismissOnBackdrop={true}
          variant='danger'
          iconName='logout'
          title='¿Cerrar sesión?'
          description='Se cerrará tu sesión actual en este dispositivo y volverás a la pantalla de acceso.'
          primaryText='Cerrar sesión'
          onPrimaryPress={handleConfirmLogout}
          secondaryText='Cancelar'
          onSecondaryPress={() => setShowLogoutModal(false)}
        />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#FFFFFF',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 12,
    gap: 12,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  badge: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#FCEBEC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    fontFamily: 'PlusJakartaSans_700Bold',
    fontSize: 11,
    lineHeight: 14,
    color: '#8A151B',
  },
  textWrap: {
    flex: 1,
    gap: 1,
  },
  title: {
    fontFamily: 'PlusJakartaSans_700Bold',
    fontSize: 15,
    lineHeight: 20,
    color: '#16161A',
  },
  subtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    lineHeight: 16,
    color: '#525260',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 9999,
    backgroundColor: '#FCEBEC',
  },
  logoutButtonPressed: {
    opacity: 0.8,
  },
  logoutText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
    lineHeight: 16,
    color: '#8A151B',
  },
  divider: {
    height: 1,
    width: '100%',
    backgroundColor: '#ECECF2',
  },
});
