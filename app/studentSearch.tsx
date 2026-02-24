import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import PageHeader from "../components/PageHeader";
import { students } from "../constants/data";

export default function StudentSearch() {
  const [query, setQuery] = useState("");
  const [recent, setRecent] = useState<any[]>([]);

  const filtered = students.filter((s) =>
    s.name.toLowerCase().includes(query.toLowerCase()),
  );

  const openProfile = (student) => {
    setRecent((prev) =>
      [student, ...prev.filter((p) => p.id !== student.id)].slice(0, 3),
    );
    router.push(`/student/${student.id}`);
  };

  return (
    <View style={{ flex: 1 }}>
      <PageHeader title="Search Student" />

      {/* Search Input */}
      <View style={styles.searchBox}>
        <Ionicons name="search" size={20} color="#777" />
        <TextInput
          placeholder="Search student..."
          style={{ marginLeft: 8, flex: 1 }}
          value={query}
          onChangeText={setQuery}
        />
      </View>

      {/* Recent Searches */}
      {recent.length > 0 && (
        <View style={{ paddingHorizontal: 15 }}>
          <Text style={styles.section}>Recent</Text>
          <View style={styles.chipContainer}>
            {recent.map((s) => (
              <Text key={s.id} style={styles.chip}>
                {s.name}
              </Text>
            ))}
          </View>
        </View>
      )}

      {/* Student Cards */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Pressable style={styles.card} onPress={() => openProfile(item)}>
            <Ionicons name="person-circle" size={42} color="#1B3461" />
            <View style={{ marginLeft: 12 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.meta}>Tap to view profile</Text>
            </View>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  searchBox: {
    flexDirection: "row",
    backgroundColor: "#fff",
    margin: 15,
    padding: 12,
    borderRadius: 12,
    alignItems: "center",
  },

  section: {
    fontWeight: "bold",
    marginBottom: 6,
  },

  chipContainer: {
    flexDirection: "row",
    marginBottom: 10,
  },

  chip: {
    backgroundColor: "#e8f0fe",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    marginRight: 6,
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    marginHorizontal: 15,
    marginBottom: 10,
    padding: 12,
    borderRadius: 14,
    elevation: 3,
  },

  name: {
    fontWeight: "600",
    fontSize: 16,
  },

  meta: {
    fontSize: 12,
    color: "#777",
  },
});
