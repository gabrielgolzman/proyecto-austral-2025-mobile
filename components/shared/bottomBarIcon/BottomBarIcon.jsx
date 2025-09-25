import { StyleSheet } from 'react-native'
import { Ionicons } from '@expo/vector-icons';

const BottomBarIcon = ({
    focused,
    name = 'help',
    size = 24,
    activeColor = '#177F10',
    inactiveColor = '#CCCCCC',
}) => {
    return <Ionicons name={name} size={size} color={focused ? activeColor : inactiveColor} />
}

export default BottomBarIcon

const styles = StyleSheet.create({})