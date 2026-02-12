import { useRouter } from "expo-router"
import { useUser } from "../../hooks/useUser"
import { useEffect } from "react"
import { ViewProps, Text } from "react-native"

const GuestOnly = ({ children }: ViewProps) => {

    const router = useRouter()
    const { authChecked, user } = useUser()

    useEffect(() => {
        if (authChecked && user) {
            router.replace('/profile')
        }
    }, [authChecked, user])

    if (!authChecked || user) {
        return (
            <Text>
                Loading...
            </Text>
        )
    }

    return children
}

export default GuestOnly