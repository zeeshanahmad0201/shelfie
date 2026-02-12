import { Text } from 'react-native'
import { useUser } from "../../hooks/useUser"

import Spacer from "../../components/Spacer"
import ThemedButton from "../../components/ThemedButton"
import ThemedText from "../../components/ThemedText"
import ThemedView from "../../components/ThemedView"

const Profile = () => {

    const { logout, user } = useUser()

    const logoutUser = async () => {
        try {
            await logout()
        } catch (error: any) {
            console.log(error.message)
        }
    }

    return (
        <ThemedView main justifyContent>
            <ThemedText title>
                {user?.email}
            </ThemedText>
            <Spacer />

            <ThemedText>
                Time to start reading some books
            </ThemedText>

            {/* Logout */}
            <ThemedButton onPress={logoutUser}>
                <Text style={{ color: "#ffffff" }}>Logout</Text>
            </ThemedButton>

            <Spacer />
        </ThemedView>
    )
}

export default Profile