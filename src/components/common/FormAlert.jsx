import { StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function FormAlert({ message = '', type = 'error' }) {
  if (!message) {
    return null;
  }

  const isSuccess = type === 'success';

  return (
    <View
      style={[styles.container, isSuccess ? styles.successContainer : styles.errorContainer]}
      accessibilityRole='alert'
    >
      <MaterialCommunityIcons
        name={isSuccess ? 'check-circle-outline' : 'alert-circle-outline'}
        size={20}
        color={isSuccess ? '#12B76A' : '#F04438'}
      />
      <Text style={[styles.text, isSuccess ? styles.successText : styles.errorText]}>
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
  errorContainer: {
    backgroundColor: '#FEECEB',
    borderColor: '#F04438',
  },
  successContainer: {
    backgroundColor: '#E7F8F0',
    borderColor: '#12B76A',
  },
  text: {
    flex: 1,
    fontFamily: 'Inter_600SemiBold',
    fontSize: 13,
    lineHeight: 18,
  },
  errorText: {
    color: '#B42318',
  },
  successText: {
    color: '#067647',
  },
});
