import { StyleSheet } from 'react-native'

import { Text, TextProps, useColorScheme } from 'react-native'
import { Colors } from '../constants/Colors'

const ThemedText = ({ style, title = false, ...props }: TextProps & { title?: boolean }) => {

    const colorScheme = useColorScheme() ?? 'light'
    const theme = Colors[colorScheme]

    const textColor = title ? theme.title : theme.text
    style ??= styles.title
    return (
        <Text style={[{ color: textColor }, style]} {...props} />
    )
}

export default ThemedText

const styles = StyleSheet.create({
    title: {
        fontWeight: 'bold',
        fontSize: 18,
        textAlign: "center",
    },
})