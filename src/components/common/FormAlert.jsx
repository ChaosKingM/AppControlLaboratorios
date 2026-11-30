import { StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAccessibility } from '../../context/AccessibilityContext';

export default function FormAlert({ message = '', type = 'error' }) {
  const { colors, scaleFont } = useAccessibility();

  if (!message) {
    return null;
  }

  const isSuccess = type === 'success';
  const backgroundColor = isSuccess ? colors.greenFill : colors.redFill;
  const borderColor = isSuccess ? colors.greenDot : colors.redDot;
  const textColor = isSuccess ? colors.greenText : colors.redText;

  return (
    <View
      style={[styles.container, { backgroundColor, borderColor }]}
      accessibilityRole='alert'
    >
      <MaterialCommunityIcons
        name={isSuccess ? 'check-circle-outline' : 'alert-circle-outline'}
        size={20}
        color={borderColor}
      />
      <Text style={[styles.text, { color: textColor, fontSize: scaleFont(13) }]}>
        {message}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: 'stretch',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 16,
    borderWidth: 1,
  },
  text: {
    flex: 1,
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 18,
  },
});
