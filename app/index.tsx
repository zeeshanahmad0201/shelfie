import { StyleSheet, Text } from 'react-native'
import { Link } from 'expo-router'

// themed components
import ThemedView from '../components/ThemedView'
import ThemedLogo from '../components/ThemedLogo'
import ThemedText from '../components/ThemedText'
import Spacer from '../components/Spacer'
import ThemedCard from '../components/ThemedCard'

const Home = () => {
    return (
        <ThemedView main justifyContent>

            <ThemedLogo />
            <Spacer height={20} />

            <ThemedText style={styles.subtitle}>
                The number 1 reading list app from <ThemedText title>Xee</ThemedText>
            </ThemedText>

            <Spacer height={20} />
            <Link href="/login">
                <ThemedCard>
                    <ThemedText>Login</ThemedText>
                </ThemedCard>
            </Link>
            <Spacer height={20} />
            <Link href="/register">
                <ThemedCard>
                    <ThemedText>Register</ThemedText>
                </ThemedCard>
            </Link>
            <Spacer height={20} />
            <Link href="/profile">
                <ThemedCard>
                    <ThemedText>Profile</ThemedText>
                </ThemedCard>
            </Link>
        </ThemedView>
    )
}

export default Home

const styles = StyleSheet.create({
    subtitle: {
        fontWeight: '500',
        fontSize: 14,
        marginVertical: 10,
    },
})