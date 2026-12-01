import { createStaticNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useAuth } from '../context/AuthContext';
import LoginScreen from '../screens/Login/Login';
import RegisterScreen from '../screens/Register/Register';
import LaboratoryScreen from '../screens/Laboratory/Laboratory';
import MySessionScreen from '../screens/MySession/MySession';
import AssignEquipmentScreen from '../screens/AssignEquipment/AssignEquipment';
import ComputerDetailScreen from '../screens/ComputerDetail/ComputerDetail';
import RegisterComputerScreen from '../screens/Admin/RegisterComputer';
import RegisterEquipmentScreen from '../screens/Admin/RegisterEquipment';
import AdminAssignmentsScreen from '../screens/Admin/AdminAssignments';
import AdminUsersScreen from '../screens/Admin/AdminUsers';
import MainTabBar from '../components/common/MainTabBar';

const userIsSignedIn = () => {
  const { user } = useAuth();
  return Boolean(user);
};

const userIsSignedOut = () => !userIsSignedIn();

const userIsAdmin = () => {
  const { user } = useAuth();
  return user?.rol === 'ADMIN';
};

const userIsStudent = () => {
  const { user } = useAuth();
  return Boolean(user) && user.rol !== 'ADMIN';
};

const StudentTabs = createBottomTabNavigator({
  tabBar: (props) => <MainTabBar {...props} />,
  screenOptions: {
    headerShown: false,
  },
  screens: {
    Laboratory: {
      screen: LaboratoryScreen,
      options: { title: 'Laboratorios' },
    },
    MySession: {
      screen: MySessionScreen,
      options: { title: 'Mi sesión' },
    },
  },
});

const AdminTabs = createBottomTabNavigator({
  tabBar: (props) => <MainTabBar {...props} />,
  screenOptions: {
    headerShown: false,
  },
  screens: {
    AdminComputers: {
      screen: RegisterComputerScreen,
      options: { title: 'Computadoras' },
    },
    AdminEquipment: {
      screen: RegisterEquipmentScreen,
      options: { title: 'Periféricos' },
    },
    AdminMonitor: {
      screen: AdminAssignmentsScreen,
      options: { title: 'Monitor' },
    },
    AdminUsers: {
      screen: AdminUsersScreen,
      options: { title: 'Usuarios' },
    },
  },
});

const RootStack = createNativeStackNavigator({
  groups: {
    SignedOut: {
      if: userIsSignedOut,
      screens: {
        Login: {
          screen: LoginScreen,
          options: { headerShown: false },
        },
        Register: {
          screen: RegisterScreen,
          options: { headerShown: false },
        },
      },
    },
    StudentSignedIn: {
      if: userIsStudent,
      screens: {
        MainTabs: {
          screen: StudentTabs,
          options: { headerShown: false },
        },
        AssignEquipment: {
          screen: AssignEquipmentScreen,
          options: { headerShown: false },
        },
      },
    },
    AdminSignedIn: {
      if: userIsAdmin,
      screens: {
        AdminMainTabs: {
          screen: AdminTabs,
          options: { headerShown: false },
        },
      },
    },
    SignedInShared: {
      if: userIsSignedIn,
      screens: {
        ComputerDetail: {
          screen: ComputerDetailScreen,
          options: { headerShown: false },
        },
      },
    },
  },
});

export const Navigation = createStaticNavigation(RootStack);
