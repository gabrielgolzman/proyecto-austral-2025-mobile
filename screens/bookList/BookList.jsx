import { useState } from 'react';
import { Button, StyleSheet, View } from 'react-native'
import ReadingList from '../../components/readings/readingList/ReadingList';
import ReadingInput from '../../components/readings/readingInput/ReadingInput';

const BookList = () => {
    const [textEntered, setTextEntered] = useState('');
    const [readings, setReadings] = useState([]);
    const [showModal, setShowModal] = useState(false);

    const handleChangeText = (text) => {
        setTextEntered(text)
    }

    const handleShowModal = () => {
        setShowModal(true)
    }

    const handleHideModal = () => {
        setShowModal(false)
    }

    const handleAddReading = () => {
        if (!textEntered.length) {
            Alert.alert("La lectura no puede ser vacía")
            return;
        }

        setReadings((prevReadings) => [
            {
                id: `${textEntered}${Math.random()}`,
                text: textEntered
            },
            ...prevReadings])
        setTextEntered('')
        setShowModal(false);
    }

    const handleDeleteReading = (id) => {
        setReadings(prevReadings => prevReadings.filter(pr => pr.id !== id));
    }

    return (
        <View style={styles.container}>
            <Button title='Mostrar modal' onPress={handleShowModal} />
            <ReadingInput
                modalVisible={showModal}
                textEntered={textEntered}
                onChangeText={handleChangeText}
                onPress={handleAddReading}
                onHideModal={handleHideModal} />
            <ReadingList
                readings={readings}
                onDeleteReading={handleDeleteReading} />
        </View>
    )
}

export default BookList

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 50,
    },
});