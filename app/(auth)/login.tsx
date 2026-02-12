import { Keyboard, Text, TouchableWithoutFeedback } from 'react-native'
import { Link } from 'expo-router'

// themed components
import ThemedView from '../../components/ThemedView'
import ThemedText from '../../components/ThemedText'
import Spacer from '../../components/Spacer'
import ThemedButton from '../../components/ThemedButton'
import ThemedTextInput from '../../components/ThemedTextInput'
import { useState } from 'react'
import { useUser } from '../../hooks/useUser'
import { account } from '../../lib/appwrite'
import ThemedCard from '../../components/ThemedCard'

const Login = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState(null)

    const { user, login } = useUser()

    const handleSubmit = async () => {
        // reset the error before the operation
        setError(null)
        try {
            await login(email, password)
        } catch (error: any) {
            setError(error.message)
        }
    }

    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <ThemedView main justifyContent>
                <ThemedText title>
                    Welcome Back,
                </ThemedText>
                <ThemedText title>
                    Login to continue.
                </ThemedText>

                {/* Email */}
                <Spacer height={20} />
                <ThemedTextInput placeholder="Email" style={{ width: "80%" }} keyboardType='email-address' onChangeText={setEmail} value={email} />

                {/* Password */}
                <Spacer height={20} />
                <ThemedTextInput placeholder="Password" style={{ width: "80%" }} onChangeText={setPassword} value={password} secureTextEntry />

                {/* Submit button */}
                <Spacer height={20} />
                <ThemedButton onPress={handleSubmit} style={{ width: "80%" }}>
                    <Text style={{ color: "#f2f2f2" }}>Login</Text>
                </ThemedButton>

                {/* Error text */}
                {error &&
                    <ThemedCard error style={{ width: "80%" }}>
                        <Text style={{ color: "#ffffff" }}>{error}</Text>
                    </ThemedCard>
                }

                <Spacer height={10} />
                <Link href={'/register'}>
                    Don't have an account? <ThemedText title>Register</ThemedText>
                </Link>
            </ThemedView>
        </TouchableWithoutFeedback>
    )
}

export default Login