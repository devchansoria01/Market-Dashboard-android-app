import { Pressable, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import AllItems from './AllItems'
import CreateItems from './CreateItems'
import LowStock from './LowStock'


const HomeScreen = () => {
    const [view, setView] = useState(0)
    const [data, setData] = useState([
        { id: 1, name: "wheat", stock: 10, unit: "kg" },
        { id: 2, name: "rice", stock: 50, unit: "kg" },
        { id: 3, name: "sugar", stock: 15, unit: "kg" },
        { id: 4, name: "salt", stock: 5, unit: "kg" },
        { id: 5, name: "oil", stock: 30, unit: "liters" },
        { id: 6, name: "flour", stock: 25, unit: "kg" },
    ])

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Dashboard</Text>

            <View style={styles.buttonsContainer}>
                <Pressable style={[styles.button, view === 0 ? { backgroundColor: "#72C37AFF" } : null]} onPress={() => setView(0)}>
                    <Text style={[styles.buttonText, view === 0 ? { color: "white" } : null]}>All Items</Text>
                </Pressable>

                <Pressable style={[styles.button, view === 1 ? { backgroundColor: "#72C37AFF" } : null]} onPress={() => setView(1)}>
                    <Text style={[styles.buttonText, view === 1 ? { color: "white" } : null]}>Low Stock</Text>
                </Pressable>

                <Pressable style={[styles.button, view === 2 ? { backgroundColor: "#72C37AFF" } : null]} onPress={() => setView(2)}>
                    <Text style={[styles.buttonText, view === 2 ? { color: "white" } : null]}>Create Items</Text>
                </Pressable>
            </View>

            {view === 0 && <AllItems data={data} />}
            {view === 1 && <AllItems data={data.filter(item => item.stock < 20)} />}
            {view === 2 && <CreateItems data={data} setData={setData} />}

        </View>
    )
}

export default HomeScreen

const styles = StyleSheet.create({
    container: {
        width: '100%',
        height: '100%',
        padding: '4%',
        backgroundColor: '#ffffff',
    },

    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333333',

    },

    buttonsContainer: {
        flexDirection: 'row',
        gap: 10,
        marginVertical: 10,
    },

    button: {
        paddingVertical: 3.5,
        paddingHorizontal: 10,
        borderRadius: 50,
        borderWidth: 0.8,
        borderColor: 'green',
    },

    buttonText: {
        fontSize: 12,

        color: '#72C37AFF',
    }
})