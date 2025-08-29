import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, View, TouchableOpacity, Modal, Image, FlatList } from 'react-native';

export default function App() {
  const [modalVisible, setModalVisible] = useState(false);

  const data = [
    { key: '1', name: 'Goat' },
    { key: '2', name: 'Chicken' },
    { key: '3', name: 'Cows' },
  ];

  return (
    <View style={styles.container}>
      {/* Button Example */}
      <Text style={styles.label}>Button: Press to show alert</Text>
      <Button title="Press!" onPress={() => alert('Button Pressed!')} />

      {/* TouchableOpacity Example */}
      <Text style={styles.label}>TouchableOpacity: Press for feedback</Text>
      <TouchableOpacity style={styles.touchable} onPress={() => alert('TouchableOpacity Pressed!')}>
      <Text style={{ color: 'red' }}>Press Me</Text>
      </TouchableOpacity>

      {/* Modal Example */}
      <Text style={styles.label}>Modal: Press to open modal</Text>
      <Button title="Show Modal" onPress={() => setModalVisible(true)} />
      <Modal visible={modalVisible} transparent={true} animationType="slide">
        <View style={styles.modalView}>
          <Text>This is a Modal!</Text>
          <Button title="Close" onPress={() => setModalVisible(false)} />
        </View>
      </Modal>

      {/* Image Example */}
      <Text style={styles.label}>Image: Displaying a local image</Text>
      <Image source={ require('./assets/CityHub Copahagen.jpg') } style= {styles.image} />

      {/* FlatList Example */}
      <Text style={styles.label}>FlatList: List of lifestock i would need</Text>
      <FlatList
        data={data}
        renderItem={({ item }) => <Text>{item.name}</Text>}
        keyExtractor={item => item.key}
        style={{ width: 150}}
      />

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#794646ff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  image: {
    width: 400,
    height: 200,
    marginBottom: 10,
    borderRadius: 10,
  },
  label: {
    marginTop: 20,
    marginBottom: 5,
    fontWeight: 'bold',
  },
  touchable: {
    backgroundColor: 'green',
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
  },
  modalView: {
    marginTop: 200,
    marginHorizontal: 40,
    backgroundColor: 'red',
    padding: 20,
    alignItems: 'center',
    borderRadius: 10,
    elevation: 5,
  },

});

