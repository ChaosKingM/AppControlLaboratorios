import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Text, StyleSheet, View } from 'react-native';
import { useAccessibility } from '../../context/AccessibilityContext';

export default function Advice({
  texto = 'Ingresa exclusivamente con tu correo institucional @utr.edu.mx.',
}) {
  const { colors, scaleFont } = useAccessibility();

  return (
    <View style={[styles.container, { backgroundColor: colors.royal }]}>
      <MaterialCommunityIcons
        name='information-outline'
        size={18}
        color={colors.accent}
      />
      <Text
        style={[
          styles.text,
          { color: colors.secondary, fontSize: scaleFont(12) },
        ]}
      >
        {texto}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    alignSelf: 'stretch',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
    borderRadius: 16,
  },
  text: {
    flex: 1,
    fontFamily: 'Inter_400Regular',
    lineHeight: 18,
  },
});
