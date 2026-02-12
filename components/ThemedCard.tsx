import { StyleSheet, useColorScheme, ViewProps, View } from 'react-native'
import { Colors } from '../constants/Colors'

const ThemedCard = ({ style, error = false, ...props }: ViewProps & { error?: boolean }) => {
    const colorScheme = useColorScheme() ?? 'light'
    const theme = Colors[colorScheme]

    const bgColor = error ? Colors.warning : theme.uiBackground

    return (
        <View style={[{ backgroundColor: bgColor }, styles.card, style]} {...props} />
    )
}

export default ThemedCard

const styles = StyleSheet.create({
    card: {
        borderRadius: 10,
        paddingVertical: 12,
        paddingHorizontal: 30,
        boxShadow: '1.5px 1.5px rgba(0, 0, 0, 0.1)',
        color: 'white',
    },
})