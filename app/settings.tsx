import { useContext } from "react";
import { StyleSheet, Switch, Text, View } from "react-native";
import PageHeader from "../components/PageHeader";
import { ThemeContext } from "../context/ThemeContext";

export default function Settings() {
  const ctx = useContext(ThemeContext) || {};
  const dark = ctx.dark ?? false;
  const setDark = ctx.setDark ?? (() => {});

  return (
    <View style={{ flex: 1 }}>
      <PageHeader title="Settings" />
      <View style={styles.container}>
        <Text style={styles.label}>Dark Mode</Text>
        <Switch value={dark} onValueChange={setDark} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  label: { fontSize: 18, marginBottom: 10 },
});
