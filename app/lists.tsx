// app/lists.tsx
import { View, Text, FlatList, SectionList, StyleSheet } from "react-native";

const DATA = ["Item 1", "Item 2", "Item 3"];
const SECTIONS = [
  { title: "Frutas", data: ["Maçã", "Banana", "Uva"] },
  { title: "Legumes", data: ["Cenoura", "Batata"] },
];

export default function ListsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Exemplo de Listas</Text>

      <FlatList
        data={DATA}
        renderItem={({ item }) => <Text>{item}</Text>}
        keyExtractor={(item, index) => index.toString()}
      />

      <SectionList
        sections={SECTIONS}
        renderItem={({ item }) => <Text>- {item}</Text>}
        renderSectionHeader={({ section }) => (
          <Text style={styles.section}>{section.title}</Text>
        )}
        keyExtractor={(item, index) => index.toString()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  section: { fontWeight: "bold", marginTop: 10 }
});