import { Keyboard, Text, TouchableWithoutFeedback } from 'react-native'
import { Link } from 'expo-router'

import ThemedText from "../../components/ThemedText"
import ThemedView from "../../components/ThemedView"
import Spacer from "../../components/Spacer"
import ThemedButton from '../../components/ThemedButton'
import ThemedTextInput from '../../components/ThemedTextInput'
import { useState } from 'react'
import { useUser } from '../../hooks/useUser'
import ThemedCard from '../../components/ThemedCard'

const Register = () => {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState(null)

    const { user, register } = useUser()

    const handleSubmit = async () => {
        // Reset the before the operation
        setError(null)
        try {
            await register(email, password)
        } catch (error: any) {
            setError(error.message)
        }
    }

    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <ThemedView main justifyContent>
                <ThemedText title>
                    Register
                </ThemedText>
                <ThemedText title>
                    Let's setup your account.
                </ThemedText>

                {/* Email */}
                <Spacer height={20} />
                <ThemedTextInput placeholder='Email' keyboardType='email-address' onChangeText={setEmail} value={email} style={{ width: "80%" }} />

                {/* Password */}
                <Spacer height={20} />
                <ThemedTextInput placeholder='Password' secureTextEntry onChangeText={setPassword} value={password} style={{ width: "80%" }} />

                {/* Submit button */}
                <Spacer height={20} />
                <ThemedButton onPress={handleSubmit} style={{ width: "80%" }}>
                    <Text style={{ color: "#f2f2f2" }} >Register</Text>
                </ThemedButton>

                {/* Error text */}
                {error &&
                    <ThemedCard error style={{ width: "80%" }}>
                        <Text style={{ color: "#ffffff" }}>{error}</Text>
                    </ThemedCard>
                }

                <Spacer height={10} />
                <Link href={"/login"}>
                    Already have an account? <ThemedText title>Login</ThemedText>
                </Link>
            </ThemedView>
        </TouchableWithoutFeedback>
    )
}

export default Register