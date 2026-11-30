import { createStaticNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useAuth } from '../context/AuthContext';
import LoginScreen from '../screens/Login/Login';
import RegisterScreen from '../screens/Register/Register';
import LaboratoryScreen from '../screens/Laboratory/Laboratory';
import MySessionScreen from '../screens/MySession/MySession';
import AssignEquipmentScreen from '../screens/AssignEquipment/AssignEquipment';
import MainTabBar from '../components/common/MainTabBar';

const userIsSignedIn = () => {
  const { user } = useAuth();
  return Boolean(user);
};

const userIsSignedOut = () => !userIsSignedIn();

const MainTabs = createBottomTabNavigator({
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
    SignedIn: {
      if: userIsSignedIn,
      screens: {
        MainTabs: {
          screen: MainTabs,
          options: { headerShown: false },
        },
        AssignEquipment: {
          screen: AssignEquipmentScreen,
          options: { headerShown: false },
        },
      },
    },
  },
});

export const Navigation = createStaticNavigation(RootStack);
