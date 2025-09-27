import { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  SectionList,
  ScrollView,
  Modal,
  Button,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

// Dados para a FlatList
const flatListData = [
  { id: '1', text: 'Item 1' },
  { id: '2', text: 'Item 2' },
  { id: '3', text: 'Item 3' },
  { id: '4', text: 'Item 4' },
  { id: '5', text: 'Item 5' },
];

// Dados para a SectionList
const sectionListData = [
  {
    title: 'Seção A',
    data: ['Item A1', 'Item A2', 'Item A3'],
  },
  {
    title: 'Seção B',
    data: ['Item B1', 'Item B2', 'Item B3'],
  },
];

export default function Two() {
  const [modalVisible, setModalVisible] = useState(false);

  const renderFlatListItem = ({ item }: { item: { id: string; text: string } }) => (
    <View style={styles.listItem}>
      <Text>{item.text}</Text>
    </View>
  );

  const renderSectionListItem = ({ item }: { item: string }) => (
    <View style={styles.listItem}>
      <Text>{item}</Text>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Componentes de Lista e Modal</Text>

      <Text style={styles.subtitle}>FlatList</Text>
      <FlatList
        data={flatListData}
        renderItem={renderFlatListItem}
        keyExtractor={item => item.id}
        scrollEnabled={false} // Por estar dentro de ScrollView, desabilitamos o scroll interno
      />

      <Text style={styles.subtitle}>SectionList</Text>
      <SectionList
        sections={sectionListData}
        renderItem={renderSectionListItem}
        renderSectionHeader={({ section: { title } }) => (
          <Text style={styles.sectionHeader}>{title}</Text>
        )}
        keyExtractor={(item, index) => item + index}
        scrollEnabled={false}
      />

      <View style={{ marginBottom: 30 }}>
        <Button title="Abrir Modal" onPress={() => setModalVisible(true)} />
      </View>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text style={styles.modalText}>Este é um Modal!</Text>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.closeButtonText}>Fechar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
  },
  listItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    backgroundColor: '#f0f0f0',
    padding: 10,
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
    fontSize: 18,
  },
  closeButton: {
    backgroundColor: '#2196F3',
    padding: 10,
    borderRadius: 5,
  },
  closeButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});