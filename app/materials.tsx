import { Pressable, StyleSheet, Text, View } from "react-native";
import PageHeader from "../components/PageHeader";

export default function Materials() {
  return (
    <View style={{ flex: 1 }}>
      <PageHeader title="Session Attendance" />
      <View style={styles.container}>
        <Text style={styles.title}>Study Materials</Text>

        <Pressable style={styles.upload}>
          <Text style={styles.uploadText}>Upload Study Material</Text>
        </Pressable>

        <View style={styles.card}>
          <Text>Fire Safety Guidelines.pdf</Text>
        </View>

        <View style={styles.card}>
          <Text>Warehouse Safety Video.mp4</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  upload: {
    backgroundColor: "#1B3461",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20,
  },
  uploadText: { color: "#fff", fontWeight: "bold" },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
});
