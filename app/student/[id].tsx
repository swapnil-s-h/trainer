import { useLocalSearchParams } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native";
import PageHeader from "../../components/PageHeader";
import { students } from "../../constants/data";

export default function StudentProfile() {
  const { id } = useLocalSearchParams();
  const student = students.find(s => s.id == id);

  return (
    <View style={{ flex: 1 }}>

      {/* Top header with back button */}
      <PageHeader title="Student Profile" backToHome />

      <View style={styles.container}>
        <View style={styles.header} />

        <Image
          source={{ uri: "https://i.pravatar.cc/150?img=" + id }}
          style={styles.avatar}
        />

        <Text style={styles.name}>{student.name}</Text>

        <View style={styles.badge}>
          <Text style={styles.badgeText}>92% Attendance</Text>
        </View>

        <View style={styles.card}>
          <Text>Sessions Attended: 14</Text>
          <Text>Last Session: Fire Safety</Text>
          <Text>Performance: Good</Text>
        </View>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", backgroundColor: "#f2f4f7" },

  header: {
    width: "100%",
    height: 120,
    backgroundColor: "#4A90E2",
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginTop: -60,
    borderWidth: 4,
    borderColor: "#fff",
  },

  name: { fontSize: 22, fontWeight: "bold", marginTop: 10 },

  badge: {
    backgroundColor: "#27ae60",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 8,
  },

  badgeText: { color: "#fff", fontWeight: "bold" },

  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 16,
    width: "85%",
    marginTop: 20,
  },
});