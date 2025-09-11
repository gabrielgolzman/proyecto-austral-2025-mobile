import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native'

const ReadingList = ({ readings, onDeleteReading }) => {

    if (!readings.length)
        return <Text style={styles.noReadingsText}>No hay lecturas registradas.</Text>

    return (
        <FlatList
            data={readings}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) =>
            (
                <View style={styles.readingContainer}>
                    <Pressable
                        onPress={() => onDeleteReading(item.id)}
                        style={styles.readingItem}
                        android_ripple={{ color: '#A64A08', foreground: true }}>
                        <Text style={styles.readingItem}>{item.text}</Text>
                    </Pressable>
                </View>)} />
    )
}

export default ReadingList

const styles = StyleSheet.create({
    readingContainer: {
        overflow: 'hidden',
        borderRadius: 6,
    },
    noReadingsText: {
        marginTop: 20,
        textAlign: 'center',
    },
    readingItem: {
        margin: 12,
        padding: 0,
        borderRadius: 6,
        backgroundColor: "#206B21",
        color: "#FFF"
    },

})