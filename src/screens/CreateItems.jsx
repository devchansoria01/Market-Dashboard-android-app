import { StyleSheet, Text, View, TextInput, Pressable, FlatList } from 'react-native'
import { useState } from 'react'


const CreateItems = ({ data, setData }) => {
  const [itemName, setItemName] = useState("")
  const [stockAmount, setStockAmount] = useState("")
  const [isEdit, setIsEdit] = useState(false)

  const addItemHandler = () => {
    if (itemName && stockAmount) {
      const newItem = {
        id: data.length + 1,
        name: itemName,
        stock: stockAmount
      }

      setData([...data, newItem])
      setItemName("")           // wapas khali karne ke lie
      setStockAmount("")        // wapas khali karne ke lie
      setIsEdit(false)
    }
  }

  const deleteItemHandler = (id) => {
    setData(data.filter(item => item.id !== id))
  }

  const editItemHandler = (item) => {
    setIsEdit(true)
    setItemName(item.name)
    
  }

  updateItemHandler = () => {
    if (itemName && stockAmount) {
      const updatedData = data.map(item => {
        if (item.name === itemName) {
          return { ...item, stock: stockAmount }
        }
        return item
      })

      setData(updatedData)
      setItemName("")           // wapas khali karne ke lie
      setStockAmount("")        // wapas khali karne ke lie
      setIsEdit(false)
    }
  }

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Enter Item Name ..."
        placeholderTextColor="#D7F6BFFF"
        style={styles.input}
        value={itemName}
        onChangeText={(text) => setItemName(text)}
      />
      <TextInput
        placeholder="Enter Stock amount..."
        placeholderTextColor="#D7F6BFFF"
        style={[styles.input, { marginTop: 15 }]}
        value={stockAmount}
        onChangeText={(text) => setStockAmount(text)}
      />

      <Pressable style={styles.button} onPress={() => isEdit ? updateItemHandler() : addItemHandler()}>
        <Text style={styles.buttonText}>{isEdit ? "Update Item" : "ADD Item in stock"}</Text>
      </Pressable>

      <View style={{ marginTop: 10 }}>

        <Text style={styles.headingText}>All Items in the stock</Text>

        <FlatList
          data={data}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={[styles.itemContainer, { backgroundColor: item.stock < 20 ? "#FFCCCC" : "#D7F6BFFF" }]}>
              <Text style={styles.itemText}>{item.name}</Text>
              <Text style={styles.itemText}>{item.stock}</Text>

              <View style={{ flexDirection: 'row', gap: 12 }}>

                <Pressable onPress={() => editItemHandler(item)}>
                  <Text style={styles.itemText}>Edit</Text>
                </Pressable>

                <Pressable onPress={() => deleteItemHandler(item.id)}>
                  <Text style={styles.itemText}>Delete</Text>
                </Pressable>

              </View>
            </View>
          )}

          contentContainerStyle={{ gap: 10 }}
        />
      </View>

    </View>
  )
}

export default CreateItems

const styles = StyleSheet.create({
  container: {
    paddingVertical: '4%',
    gap: 10,
  },

  input: {
    borderWidth: 1.5,
    borderColor: '#D7F6BFFF',
    borderRadius: 7,
    paddingHorizontal: 15,
    paddingVertical: 10,
  },

  button: {
    backgroundColor: "#CABFEEFF",
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 7,
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
  },

  headingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 10,
  },

  headingText: {
    fontSize: 16,
    fontWeight: 500,
    marginVertical: 10,
  },

  itemText: {
    fontSize: 15,
    fontWeight: 400,
  },

  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 7,
  },
})