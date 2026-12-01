import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAccessibility } from '../../context/AccessibilityContext';

export default function SearchBar({
  value = '',
  onChangeText,
  placeholder = 'Buscar...',
  editable = true,
}) {
  const { colors, scaleFont } = useAccessibility();

  return (
    <View
      style={[
        styles.box,
        {
          backgroundColor: colors.card,
          borderColor: colors.outline,
        },
        !editable && styles.disabled,
      ]}
    >
      <MaterialCommunityIcons name='magnify' size={18} color={colors.secondary} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor='#7A7A8C'
        autoCapitalize='none'
        autoCorrect={false}
        editable={editable}
        returnKeyType='search'
        style={[
          styles.input,
          { color: colors.text, fontSize: scaleFont(13) },
        ]}
      />
      {Boolean(value) && editable && (
        <Pressable
          onPress={() => onChangeText?.('')}
          accessibilityRole='button'
          accessibilityLabel='Limpiar búsqueda'
          hitSlop={8}
        >
          <MaterialCommunityIcons name='close' size={18} color={colors.secondary} />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    height: 44,
    borderRadius: 9999,
    borderWidth: 1,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    width: '100%',
  },
  input: {
    flex: 1,
    fontFamily: 'Inter_400Regular',
    lineHeight: 18,
    paddingVertical: 0,
  },
  disabled: {
    opacity: 0.6,
  },
});
