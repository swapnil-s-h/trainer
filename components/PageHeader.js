import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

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
    backgroundColor: "#0A1628",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 15,
    paddingTop: 60,
  },
  title: { color: "white", fontSize: 18, fontWeight: "bold" },
});
