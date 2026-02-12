import { Client, Account, Avatars } from 'react-native-appwrite'

export const client = new Client().setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID ?? '').setPlatform(process.env.PACKAGE_NAME ?? '')

export const account = new Account(client) 
export const avatars = new Avatars(client)