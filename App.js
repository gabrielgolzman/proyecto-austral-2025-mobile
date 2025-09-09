import { useState } from 'react';
import { StyleSheet, Text, TextInput, View, Button, FlatList } from 'react-native';

const App = () => {
  const [textEntered, setTextEntered] = useState('');
  const [readings, setReadings] = useState([]);

  const handleChangeText = (text) => {
    setTextEntered(text)
  }
  const handleAddReading = () => {
    setReadings((prevReadings) => [
      {
        id: prevReadings.length + 1,
        text: textEntered
      },
      ...prevReadings])
    setTextEntered('')
  }

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput
          value={textEntered}
          onChangeText={handleChangeText}
          style={styles.textInput}
          placeholder='Ingrese título de libro...' />
        <View style={styles.buttonInput}>
          <Button
            color="orange"
            title='Agregar lectura'
            onPress={handleAddReading} />
        </View>
      </View>
      <FlatList
        data={readings}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) =>
          <Text style={styles.readingItem}>{item.text}</Text>} />
    </View>
  );
}

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 50,
  },
  inputContainer: {
    justifyContent: 'center'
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
    width: '60%',
    alignSelf: 'flex-end'
  },
  readingItem: {
    margin: 12,
    padding: 8,
    borderRadius: 6,
    backgroundColor: "#206B21",
    color: "#FFF"
  }

});
