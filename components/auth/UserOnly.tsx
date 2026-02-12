import { Text, ViewProps } from "react-native"
import { useRouter } from 'expo-router'
import { useUser } from "../../hooks/useUser"
import { useEffect } from "react"

const UserOnly = ({ children }: ViewProps) => {

    const router = useRouter()
    const { authChecked, user } = useUser()

    useEffect(() => {
        if (authChecked && user === null) {
            router.replace('/login')
        }
    }, [user, authChecked])

    if (!authChecked || !user) {
        <Text>Loading...</Text>
    }

    return children
}

export default UserOnly