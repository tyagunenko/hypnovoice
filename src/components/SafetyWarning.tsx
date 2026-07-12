import { StyleSheet, Text, View } from "react-native";

import { SAFETY_WARNING } from "@/constants/safety";

export function SafetyWarning() {
  return (
    <View accessibilityRole="alert" style={styles.container}>
      <Text style={styles.title}>Safety warning</Text>
      <Text style={styles.body}>{SAFETY_WARNING}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff4d6",
    borderColor: "#d6a100",
    borderRadius: 8,
    borderWidth: 1,
    padding: 14
  },
  title: {
    color: "#3f2f00",
    fontSize: 16,
    fontWeight: "800"
  },
  body: {
    color: "#3f2f00",
    fontSize: 15,
    lineHeight: 22,
    marginTop: 6
  }
});
