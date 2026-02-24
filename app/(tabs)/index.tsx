import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router, useNavigation } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function Dashboard() {
  const navigation = useNavigation();
  const [loading, setLoading] = useState(true);

  // Splash loading effect
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  // Show loader
  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#0A1628" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* 🔹 TOP APP BAR */}
      <View style={styles.topBar}>
        <Pressable onPress={() => navigation.openDrawer()}>
          <Ionicons name="menu" size={28} color="white" />
        </Pressable>

        <Text style={styles.appTitle}>Trainer App</Text>

        <Pressable onPress={() => router.push("/studentSearch")}>
          <Ionicons name="search" size={24} color="white" />
        </Pressable>
      </View>

      {/* 🔹 HEADER GRADIENT */}
      <LinearGradient colors={["#0A1628", "#1B3461"]} style={styles.header}>
        <Text style={styles.headerText}>Trainer Dashboard</Text>
      </LinearGradient>

      {/* 🔹 TODAY TRAINING CARD */}
      <View style={styles.card}>
        <Ionicons name="calendar" size={28} color="#0A1628" />
        <Text style={styles.cardTitle}>Today's Training</Text>
        <Text>Fire Safety Training</Text>
        <Text>Warehouse Safety Drill</Text>
      </View>

      {/* 🔹 ATTENDANCE CARD */}
      <View style={styles.card}>
        <Ionicons name="stats-chart" size={28} color="#27ae60" />
        <Text style={styles.cardTitle}>Attendance</Text>
        <Text>Present: 28</Text>
        <Text>Absent: 2</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f4f7",
  },

  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f2f4f7",
  },

  topBar: {
    backgroundColor: "#0A1628",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingTop: 40,
  },

  appTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },

  header: {
    padding: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },

  headerText: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
  },

  card: {
    backgroundColor: "#fff",
    margin: 20,
    padding: 20,
    borderRadius: 16,
    elevation: 5,
  },

  cardTitle: {
    fontWeight: "bold",
    marginTop: 10,
    marginBottom: 5,
  },
});
