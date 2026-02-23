import { View, Text, Switch } from "react-native";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function Settings() {
  const { dark, setDark } = useContext(ThemeContext);

  return (
    <View style={{ padding:20 }}>
      <Text style={{ fontSize:18 }}>Dark Mode</Text>
      <Switch value={dark} onValueChange={setDark} />
    </View>
  );
}