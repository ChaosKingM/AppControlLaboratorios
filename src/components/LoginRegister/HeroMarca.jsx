import { View, Text, StyleSheet } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HeroMarca({titulo='', subtitulo=''}) {

    return(
        <SafeAreaView style={styles.heroMarca}>
        {/* Resplandor azul decorativo en la esquina inferior derecha */}
        <View pointerEvents="none" style={styles.blueGlow} />
        {/* Frame para separar el renglón superior */}
        <View style={styles.frameBadge}>
          <View style={styles.utrBadge}>
            <Text style={styles.badgeText}>UTR</Text>
          </View>
          <Text style={styles.sideBadgeText}>UTR/Laboratorios</Text>
        </View>
        {/* Iniciar sesión */}
        <View style={styles.login}>
          <Text style={styles.loginTitle}>{titulo}</Text>
          <Text style={styles.loginBody}>{subtitulo}</Text>
        </View>
      </SafeAreaView>
    )
}


const styles = StyleSheet.create({
  heroMarca: {
    width: '100%',
    paddingHorizontal: 24,
    paddingBottom: 24,
    backgroundColor: '#8A151B',
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    overflow: 'hidden',
    gap: 14, 
  },
  blueGlow: {
    position: 'absolute',
    width: 380,
    height: 380,
    right: -130,
    bottom: -190,
    backgroundImage:
      'radial-gradient(circle closest-side, rgba(52, 96, 219, 0.65) 0%, rgba(52, 96, 219, 0.3) 45%, rgba(52, 96, 219, 0) 100%)',
  },
  frameBadge: {
    flexDirection: 'row',
    gap:10,
    alignItems: 'center'
  },
  utrBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.25)',
  },
  badgeText: {
    color: '#FFFFFF',
    fontFamily: 'PlusJakartaSans_700Bold',
    fontSize: 11,
    textAlign: 'center',
    lineHeight: 14,
  },
  sideBadgeText: {
    color: '#FFFFFF',
    fontFamily: 'PlusJakartaSans_600SemiBold',
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 22,
  },
  login: {
    gap: 6
  },
  loginTitle: {
    color: '#FFFFFF',
    fontFamily: 'PlusJakartaSans_700Bold',
    fontSize: 30,
    textAlign: 'start',
    lineHeight: 36,
  },
  loginBody: {
    color: '#FFFFFF',
    fontFamily: 'PlusJakartaSans_400Regular',
    fontSize: 14,
    textAlign: 'start',
    lineHeight: 20,
  },
});
