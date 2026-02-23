import { View, Text, StyleSheet } from "react-native";
import PageHeader from "../components/PageHeader";

export default function PastSessions() {
    return (
    <View style={{ flex:1 }}>
      <PageHeader title=" Past Session Attendance" />
    <View style={styles.container}>

      <View style={styles.card}>
        <Text>Fire Safety Training</Text>
        <Text>Date: 12 Feb 2026</Text>
      </View>

      <View style={styles.card}>
        <Text>Warehouse Drill</Text>
        <Text>Date: 05 Feb 2026</Text>
      </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 15 },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },
});