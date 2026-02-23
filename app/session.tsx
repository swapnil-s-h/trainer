import { View, Text, StyleSheet, TextInput, FlatList } from "react-native";
import { useState } from "react";
import { students } from "../constants/data";
import PageHeader from "../components/PageHeader";

export default function Session() {
  const [search, setSearch] = useState("");

  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

    return (
    <View style={{ flex:1 }}>
      <PageHeader title="Session Attendance" />
    <View style={styles.container}>

      <TextInput
        placeholder="Search student..."
        style={styles.search}
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text>{item.name}</Text>
            <Text>{item.status}</Text>
          </View>
        )}
      />
    </View>
  </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  search: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 10,
    marginBottom: 15,
  },
  row: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 8,
    flexDirection: "row",
    justifyContent: "space-between",
  },
});