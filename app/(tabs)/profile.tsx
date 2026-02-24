import { Image, StyleSheet, Text, View } from "react-native";

export default function Profile() {
  return (
    <View style={styles.container}>
      <View style={styles.header} />

      <Image
        source={require("../../assets/images/profile-logo.png")}
        style={styles.avatar}
      />

      <Text style={styles.name}>Trainer Name</Text>
      <Text style={styles.role}>Safety Training Specialist</Text>

      <View style={styles.card}>
        <Text>Sessions Conducted: 48</Text>
        <Text>Average Attendance: 92%</Text>
        <Text>Experience: 5 Years</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", backgroundColor: "#f2f4f7" },
  header: {
    width: "100%",
    height: 120,
    backgroundColor: "#203e75",
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginTop: -60,
    borderWidth: 4,
    borderColor: "#0A1628",
  },
  name: { fontSize: 22, fontWeight: "bold", marginTop: 10 },
  role: { color: "#666", marginBottom: 20 },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 16,
    width: "85%",
  },
});
