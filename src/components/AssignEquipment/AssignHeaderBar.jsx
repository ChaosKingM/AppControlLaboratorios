import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAccessibility } from '../../context/AccessibilityContext';

export default function AssignHeaderBar({ label = 'Laboratorios', onBack }) {
  const { colors, scaleFont } = useAccessibility();

  return (
    <SafeAreaView edges={['top']} style={{ backgroundColor: colors.card }}>
      <View style={styles.bar}>
        <Pressable
          style={({ pressed }) => [styles.backButton, pressed && styles.backButtonPressed]}
          onPress={onBack}
          accessibilityRole='button'
          accessibilityLabel={`Volver a ${label}`}
        >
          <MaterialCommunityIcons name='arrow-left' size={20} color={colors.accent} />
          <Text
            style={[
              styles.backLabel,
              { color: colors.accent, fontSize: scaleFont(15) },
            ]}
          >
            {label}
          </Text>
        </Pressable>
      </View>
      <View style={[styles.divider, { backgroundColor: colors.divider }]} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  bar: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 16,
    paddingRight: 20,
    paddingTop: 10,
    paddingBottom: 12,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 4,
    paddingRight: 8,
  },
  backButtonPressed: {
    opacity: 0.75,
  },
  backLabel: {
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 20,
  },
  divider: {
    height: 1,
    width: '100%',
  },
});
