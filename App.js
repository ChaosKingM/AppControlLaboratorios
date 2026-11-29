import {Navigation} from './src/routes/BrowserRoutes'
import {SafeAreaProvider } from 'react-native-safe-area-context';
import useLoadFonts from './src/hooks/useLoadFonts';
import * as SplashScreen from 'expo-splash-screen';
import { AuthProvider, useAuth }from './src/context/AuthContext';

SplashScreen.preventAutoHideAsync();

function RootContent() {
    const isAppReady = useLoadFonts();
    const {isLoading} = useAuth()

    if (!isAppReady || isLoading) return null;
    return <Navigation />
}

export default function App() {
    return (
    <SafeAreaProvider>
        <AuthProvider>
            <RootContent/>
        </AuthProvider>
    </SafeAreaProvider>
    )
}




