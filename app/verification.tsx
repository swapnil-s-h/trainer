import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import PageHeader from "../components/PageHeader";
import { students } from "../constants/data";

export default function Verification() {
  const verified = students.filter((s) => s.category === "verified");
  const mismatch = students.filter((s) => s.category === "mismatch");
  const location = students.filter((s) => s.category === "location");

  const Category = ({ title, data, color, icon }) => (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Ionicons name={icon} size={22} color={color} />
        <Text style={[styles.title, { color }]}>{title}</Text>
      </View>

      {data.map((student) => (
        <View key={student.id} style={styles.studentRow}>
          <Ionicons name="person-circle" size={38} color="#1B3461" />
          <Text style={styles.name}>{student.name}</Text>
        </View>
      ))}
    </View>
  );

  return (
    <View style={{ flex: 1 }}>
      <PageHeader title="Verification" />

      <View style={styles.container}>
        <Category
          title="Verified Students"
          data={verified}
          color="green"
          icon="checkmark-circle"
        />
        <Category
          title="Face Mismatch"
          data={mismatch}
          color="orange"
          icon="alert-circle"
        />
        <Category
          title="Outside Campus"
          data={location}
          color="red"
          icon="close-circle"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },

  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
  },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },

  title: {
    marginLeft: 8,
    fontWeight: "bold",
    fontSize: 16,
  },

  studentRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f6f8fb",
    padding: 10,
    borderRadius: 12,
    marginBottom: 8,
  },

  name: {
    marginLeft: 10,
    fontSize: 15,
    fontWeight: "600",
  },
});
