import { View } from 'react-native';
import { styles } from '../../screens/Admin/AdminStyles';
import { useAccessibility } from '../../context/AccessibilityContext';
import AppHeader from '../common/AppHeader';
import AccessibilityFab from '../common/AccessibilityFab';

export default function AdminTabLayout({ children }) {
  const { colors } = useAccessibility();

  return (
    <View style={[styles.screen, { backgroundColor: colors.canvas }]}>
      <AppHeader />
      {children}
      <AccessibilityFab />
    </View>
  );
}
