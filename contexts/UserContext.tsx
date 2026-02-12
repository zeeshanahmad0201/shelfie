import { createContext, PropsWithChildren, useState, useEffect } from 'react'
import { ID } from 'react-native-appwrite'
import { User } from '../models/User'
import { account } from '../lib/appwrite'

type UserContextType = {
    user: User | null
    login: (email: string, password: string) => Promise<void>
    register: (email: string, password: string) => Promise<void>
    logout: () => Promise<void>
    authChecked: boolean
}

export const UserContext = createContext<UserContextType | null>(null)

export function UserProvider({ children }: PropsWithChildren) {

    const [user, setUser] = useState<User | null>(null)
    const [authChecked, setAuthChecked] = useState<boolean>(false)

    async function login(email: string, password: string) {
        try {
            await account.createEmailPasswordSession({ email, password })
            const response = await account.get()
            setUser({
                id: response.$id,
                email: response.email
            })
        } catch (error: any) {
            throw Error(error.message)
        }
    }

    async function register(email: string, password: string) {
        try {
            await account.create({ userId: ID.unique(), email, password })
            await login(email, password)
        } catch (error: any) {
            throw Error(error.message)
        }
    }

    async function logout() {
        try {
            await account.deleteSession({ sessionId: "current" })
            setUser(null)
        } catch (error: any) {
            throw Error(error.message)
        }
    }

    async function checkInitialUser() {
        try {
            const response = await account.get()
            setUser({
                id: response.$id,
                email: response.email,
            })
        } catch (error: any) {
            setUser(null)
        } finally {
            setAuthChecked(true)
        }
    }

    useEffect(() => {
        checkInitialUser()
    }, [])

    return (
        <UserContext.Provider value={{ user, login, register, logout, authChecked }} >
            {children}
        </UserContext.Provider>
    )
}