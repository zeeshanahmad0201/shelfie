import { StyleSheet } from 'react-native'

import { useColorScheme, View, ViewProps } from 'react-native'
import { Colors } from '../constants/Colors'
import { SafeAreaView } from 'react-native-safe-area-context'

const ThemedView = ({ style, main = false, justifyContent = false, ...props }: ViewProps & { main?: boolean, justifyContent?: boolean }) => {
    const colorScheme = useColorScheme()
    const theme = Colors[colorScheme ?? 'light']

    style = [style, {justifyContent: justifyContent ? 'center': 'flex-start'}]
    if (main) {
        style = [style, styles.container]
        return <SafeAreaView style={[{ backgroundColor: theme.background }, style]} {...props} />
    }

    return (
        <View style={[{ backgroundColor: theme.background }, style]} {...props} />
    )
}

export default ThemedView

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
    },
})
