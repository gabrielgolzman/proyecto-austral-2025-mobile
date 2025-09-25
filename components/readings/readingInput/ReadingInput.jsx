import { Button, StyleSheet, TextInput, View, Modal } from 'react-native'

const ReadingInput = ({
    modalVisible,
    textEntered,
    onChangeText,
    onPress,
    onHideModal

}) => {
    return (
        <Modal visible={modalVisible} animationType='slide'>
            <View style={styles.inputContainer}>
                <TextInput
                    value={textEntered}
                    onChangeText={onChangeText}
                    style={styles.textInput}
                    placeholder='Ingrese título de libro...' />
                <View style={styles.buttonInput}>
                    <Button
                        color="grey"
                        title='Cancelar'
                        onPress={onHideModal}
                    />
                    <Button
                        color="orange"
                        title='Agregar lectura'
                        onPress={onPress} />
                </View>
            </View>
        </Modal>
    )
}

export default ReadingInput;

const styles = StyleSheet.create({
    inputContainer: {
        justifyContent: 'center',
        padding: 20
    },
    textInput: {
        width: '100%',
        marginRight: 8,
        marginVertical: 15,
        padding: 8,
        borderWidth: 1,
        borderColor: "#CCCCCC"
    },
    buttonInput: {
        width: '100%',
        alignSelf: 'flex-end',
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
})