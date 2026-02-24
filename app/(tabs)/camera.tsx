import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

export default function CameraMock() {
  return (
    <View style={styles.container}>
      <View style={styles.frame}>
        <Text style={styles.frameText}>Camera Preview</Text>
      </View>

      <Ionicons name="camera" size={70} color="#1B3461" />
      <Text style={styles.capture}>Capture Batch Photo</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  frame: {
    width: 260,
    height: 260,
    borderWidth: 3,
    borderColor: "#1B3461",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
  },
  frameText: { color: "#888" },
  capture: { marginTop: 10, fontWeight: "bold" },
});
