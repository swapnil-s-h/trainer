import { Ionicons } from "@expo/vector-icons";
import { Drawer } from "expo-router/drawer";
import { ThemeProvider } from "../context/ThemeContext";

export default function Layout() {
  return (
    <ThemeProvider>
      <Drawer
        screenOptions={{
          headerShown: false,
          drawerActiveTintColor: "#0A1628",
          drawerLabelStyle: { marginLeft: -10, fontSize: 15 },
        }}
      >
        <Drawer.Screen
          name="(tabs)"
          options={{
            title: "Home",
            drawerIcon: ({ color, size }) => (
              <Ionicons name="grid-outline" size={size} color={color} />
            ),
          }}
        />

        <Drawer.Screen
          name="session"
          options={{
            title: "Session Attendance",
            drawerIcon: ({ color, size }) => (
              <Ionicons name="people-outline" size={size} color={color} />
            ),
          }}
        />

        <Drawer.Screen
          name="verification"
          options={{
            title: "Verification",
            drawerIcon: ({ color, size }) => (
              <Ionicons
                name="shield-checkmark-outline"
                size={size}
                color={color}
              />
            ),
          }}
        />

        <Drawer.Screen
          name="materials"
          options={{
            title: "Materials",
            drawerIcon: ({ color, size }) => (
              <Ionicons
                name="document-text-outline"
                size={size}
                color={color}
              />
            ),
          }}
        />

        <Drawer.Screen
          name="pastSessions"
          options={{
            title: "Past Sessions",
            drawerIcon: ({ color, size }) => (
              <Ionicons name="time-outline" size={size} color={color} />
            ),
          }}
        />

        <Drawer.Screen
          name="scores"
          options={{
            title: "Test Scores",
            drawerIcon: ({ color, size }) => (
              <Ionicons name="bar-chart-outline" size={size} color={color} />
            ),
          }}
        />

        <Drawer.Screen
          name="studentSearch"
          options={{
            title: "Student Search",
            drawerIcon: ({ color, size }) => (
              <Ionicons name="search-outline" size={size} color={color} />
            ),
          }}
        />
      </Drawer>
    </ThemeProvider>
  );
}
