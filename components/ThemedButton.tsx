import { Pressable, StyleSheet, PressableProps } from 'react-native'
import { Colors } from '../constants/Colors'

const ThemedButton = ({ style, ...props }: PressableProps) => {
    return (
        <Pressable style={({pressed}) => [styles.btn, pressed && styles.pressed, style as any]}  {...props} />
    )
}

export default ThemedButton

const styles = StyleSheet.create({
    btn: {
        backgroundColor: Colors.primary,
        padding: 15,
        borderRadius: 6,
        marginVertical: 10,
        alignItems: 'center',
        fontWeight: 'bold',
    },
    pressed: {
        opacity: 0.8
    }
})