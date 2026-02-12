import { Stack } from 'expo-router'
import { useColorScheme } from 'react-native'
import { Colors } from '../constants/Colors'
import { StatusBar } from 'expo-status-bar'
import { UserProvider } from '../contexts/UserContext'

const RootLayout = () => {
    const colorScheme = useColorScheme() ?? 'light'
    const theme = Colors[colorScheme]

    return (
        <UserProvider>
            <StatusBar style={'auto'} />
            <Stack screenOptions={{
                headerStyle: { backgroundColor: theme.background },
                headerTintColor: theme.title,
            }}>
                <Stack.Screen name='index' options={{ headerShown: false }} />
                <Stack.Screen name='(auth)' options={{ headerShown: false }} />
                <Stack.Screen name='(dashboard)' options={{ headerShown: false }} />
            </Stack>
        </UserProvider>
    )
}

export default RootLayout