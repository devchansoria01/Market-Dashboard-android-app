import { Pressable, StyleSheet, Text, View } from 'react-native'
import React, { useState, useEffect } from 'react' // Import useEffect
import AsyncStorage from '@react-native-async-storage/async-storage'
import AllItems from './AllItems'
import CreateItems from './CreateItems'

// I updated this to setIsLoggedIn to match the App.jsx we created earlier!
const HomeScreen = ({ setIsLoggedIn }) => {
    const [view, setView] = useState(0)
    
    // Start with an empty array so we don't accidentally save defaults over your real data
    const [data, setData] = useState([])
    const [isDataLoaded, setIsDataLoaded] = useState(false) // Tracks if we finished loading

    // Default data to use if it's the user's very first time opening the app
    const defaultData = [
        { id: 1, name: "wheat", stock: 10, unit: "kg" },
        { id: 2, name: "rice", stock: 50, unit: "kg" },
        { id: 3, name: "sugar", stock: 15, unit: "kg" },
        { id: 4, name: "salt", stock: 5, unit: "kg" },
        { id: 5, name: "oil", stock: 30, unit: "liters" },
        { id: 6, name: "flour", stock: 25, unit: "kg" },
    ];

    // 1. LOAD DATA ON STARTUP
    useEffect(() => {
        const loadInventory = async () => {
            try {
                const storedData = await AsyncStorage.getItem('@inventory_data');
                if (storedData !== null) {
                    // We found saved data! Parse it back into an array
                    setData(JSON.parse(storedData));
                } else {
                    // No saved data found. Use the defaults.
                    setData(defaultData);
                }
            } catch (error) {
                console.error("Failed to load inventory", error);
                setData(defaultData); // Fallback to defaults if something breaks
            } finally {
                setIsDataLoaded(true); // Tell the app we are done loading
            }
        };

        loadInventory();
    }, []);

    // 2. AUTO-SAVE DATA WHEN IT CHANGES
    useEffect(() => {
        const saveInventory = async () => {
            try {
                // Stringify the array so AsyncStorage can save it
                await AsyncStorage.setItem('@inventory_data', JSON.stringify(data));
            } catch (error) {
                console.error("Failed to save inventory", error);
            }
        };

        // Only save if we have already finished our initial load
        if (isDataLoaded) {
            saveInventory();
        }
    }, [data, isDataLoaded]); // This runs every time 'data' is updated!

    const handleLogout = async () => {
        try {
            await AsyncStorage.removeItem('@userToken'); // Make sure this matches App.jsx token name!
            setIsLoggedIn(false); 
        } catch (error) {
            console.error("Failed to log out", error);
        }
    }

    // Wait to render the items until data is loaded, otherwise it flashes empty
    if (!isDataLoaded) {
        return (
            <View style={styles.container}>
                <Text>Loading Inventory...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Dashboard</Text>
                <Pressable onPress={handleLogout}>
                    <Text style={styles.logoutText}>Logout</Text>
                </Pressable>
            </View>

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
            {/* CreateItems just updates 'data', and our useEffect will auto-save it! */}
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
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333333',
    },
    logoutText: {
        fontSize: 14,
        color: '#FF3B30', 
        fontWeight: '600',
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