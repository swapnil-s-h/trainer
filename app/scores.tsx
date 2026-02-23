import { View, Text, StyleSheet } from "react-native";
import { scores } from "../constants/data";
import PageHeader from "../components/PageHeader";

export default function Scores() {
  return (
    <View style={{ flex:1 }}>
      <PageHeader title="Past Test Scores" />
    <View style={styles.container}>

      {scores.map((s, i) => (
        <View key={i} style={styles.row}>
          <Text>{s.name}</Text>
          <Text>{s.score}%</Text>
        </View>
      ))}
    </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 15 },
  row: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 8,
    flexDirection: "row",
    justifyContent: "space-between",
  },
});