import { useState } from 'react';
import { View } from 'react-native';
import { styles } from './AdminStyles';
import { useAccessibility } from '../../context/AccessibilityContext';
import AppHeader from '../../components/common/AppHeader';
import AccessibilityFab from '../../components/common/AccessibilityFab';
import RegisterComputerScreen from './RegisterComputer';
import RegisterEquipmentScreen from './RegisterEquipment';
import AdminAssignmentsScreen from './AdminAssignments';
import AdminUsersScreen from './AdminUsers';

export default function AdminHubScreen() {
  const { colors } = useAccessibility();
  const [activeTab, setActiveTab] = useState('computers');

  const renderSection = () => {
    switch (activeTab) {
      case 'equipment':
        return (
          <RegisterEquipmentScreen
            activeTab={activeTab}
            onSelectTab={setActiveTab}
          />
        );
      case 'monitor':
        return (
          <AdminAssignmentsScreen
            activeTab={activeTab}
            onSelectTab={setActiveTab}
          />
        );
      case 'users':
        return (
          <AdminUsersScreen activeTab={activeTab} onSelectTab={setActiveTab} />
        );
      case 'computers':
      default:
        return (
          <RegisterComputerScreen
            activeTab={activeTab}
            onSelectTab={setActiveTab}
          />
        );
    }
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.canvas }]}>
      <AppHeader />
      {renderSection()}
      <AccessibilityFab />
    </View>
  );
}
