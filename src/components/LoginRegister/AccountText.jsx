import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useAccessibility } from '../../context/AccessibilityContext';

export default function AccountText({ action, questionText = '', redirectText = '' }) {
  const { colors, scaleFont } = useAccessibility();

  return (
    <View style={styles.container}>
      <Text
        style={[
          styles.questionText,
          { color: colors.secondary, fontSize: scaleFont(14) },
        ]}
      >
        {questionText}
      </Text>
      <Pressable onPress={action} accessibilityRole='button'>
        <Text
          style={[
            styles.redirectText,
            { color: colors.accent, fontSize: scaleFont(14) },
          ]}
        >
          {redirectText}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: 'stretch',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  questionText: {
    fontFamily: 'Inter_400Regular',
    lineHeight: 20,
  },
  redirectText: {
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 20,
  },
});
