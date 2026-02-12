import { Image, useColorScheme } from 'react-native'

const ThemedLogo = () => {
    const colorScheme = useColorScheme()


    const lightLogo = require('../assets/logo_light.png')
    const darkLogo = require('../assets/logo_dark.png')

    const logo = colorScheme === 'dark' ? darkLogo : lightLogo
    return (
        <Image source={logo} />
    )
}

export default ThemedLogo