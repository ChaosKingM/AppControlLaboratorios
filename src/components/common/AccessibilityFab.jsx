import { useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import AccessibilityModal from './AccessibilityModal';

export default function AccessibilityFab({ style }) {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <Pressable
        style={({ pressed }) => [
          styles.fab,
          pressed && styles.fabPressed,
          style,
        ]}
        onPress={() => setVisible(true)}
        accessibilityRole='button'
        accessibilityLabel='Abrir opciones de accesibilidad y tema'
      >
        <MaterialCommunityIcons name='human' size={22} color='#FFFFFF' />
      </Pressable>

      <AccessibilityModal visible={visible} onClose={() => setVisible(false)} />
    </>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
    width: 44,
    height: 44,
    borderRadius: 9999,
    backgroundColor: '#3460DB',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#16161A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 16,
    elevation: 8,
  },
  fabPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.96 }],
  },
});
