import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function AppHeader({ onSearch }) {
  return (
    <View style={styles.header}>
      <Ionicons name="menu" size={28} color="white" />

      <Text style={styles.title}>Trainer App</Text>

      <Pressable onPress={onSearch}>
        <Ionicons name="search" size={24} color="white" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: "#0A1628",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 15,
  },
  title: { color: "white", fontSize: 18, fontWeight: "bold" },
});
