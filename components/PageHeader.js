import { View, Text, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "expo-router";

export default function PageHeader({ title }) {
  const navigation = useNavigation();

const handleBack = () => {
  if (navigation.canGoBack()) {
    navigation.goBack();
  } else {
    navigation.navigate("(tabs)");
  }
};

  return (
    <View style={styles.header}>
      <Pressable onPress={handleBack}>
        <Ionicons name="arrow-back" size={24} color="white" />
      </Pressable>

      <Text style={styles.title}>{title}</Text>

      <Ionicons name="ellipsis-vertical" size={22} color="white" />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: "#4A90E2",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 15,
  },
  title: { color: "white", fontSize: 18, fontWeight: "bold" },
});