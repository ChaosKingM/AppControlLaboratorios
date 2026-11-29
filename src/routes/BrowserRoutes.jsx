import { createStaticNavigation } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { useAuth } from '../context/AuthContext';
import LoginScreen from '../screens/Login/Login'
import LaboratoryScreen from '../screens/Laboratory/Laboratory'
import RegisterScreen from '../screens/Register/Register';

const userIsSignedIn = () => {
    const {user} = useAuth();
    return Boolean(user)
}

const userIsSignedOut = () => !userIsSignedIn()

const RootStack = createNativeStackNavigator({
    groups: {
        SignedOut: {
            if:userIsSignedOut,
            screens: {
                Login: {
                    screen: LoginScreen,
                    options: {headerShown: false}
                },
                Register: {
                    screen: RegisterScreen,
                    options: {headerShown: false}
                }
            },
        },
        SignedIn: {
            if:userIsSignedIn,
            screens: {
                Laboratory: {
                    screen: LaboratoryScreen,
                    options: {title: "UTR/Laboratorios"}
                }
            }
            
        }
    }
});

export const Navigation = createStaticNavigation(RootStack);