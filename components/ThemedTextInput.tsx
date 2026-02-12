import { TextInput, useColorScheme, TextInputProps } from "react-native"
import { Colors } from "../constants/Colors"

const ThemedTextInput = ({ style, ...props }: TextInputProps) => {
    const colorScheme = useColorScheme() ?? 'light'
    const theme = Colors[colorScheme]
    return (
        <TextInput
            style={[
                {
                    backgroundColor: theme.uiBackground,
                    color: theme.text,
                    borderRadius: 6,
                    padding: 20,
                },
                style,
            ]}
            {...props}
        />
    )
}

export default ThemedTextInput