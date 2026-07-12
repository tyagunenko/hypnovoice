import { Link } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import { SafetyWarning } from "@/components/SafetyWarning";
import { formatDuration } from "@/utils/duration";

const routes = [
  { href: "/editor", label: "New Script", detail: "Create or paste a script" },
  { href: "/studio", label: "Studio", detail: "Adjust voice and session settings" },
  { href: "/preview", label: "Preview", detail: "Check narration flow" },
  { href: "/player", label: "Player", detail: "Play saved sessions" },
  { href: "/settings", label: "Settings", detail: "Safety and app preferences" }
] as const;

export default function LibraryScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.eyebrow}>Private local MVP</Text>
      <Text style={styles.title}>Hypnosis Voice Studio</Text>
      <Text style={styles.description}>
        Phase 0 navigation is wired. Business features begin in Phase 1.
      </Text>
      <SafetyWarning />
      <View style={styles.statRow}>
        <Text style={styles.statLabel}>Sample estimate</Text>
        <Text style={styles.statValue}>{formatDuration(185000)}</Text>
      </View>
      <View style={styles.linkList}>
        {routes.map((route) => (
          <Link key={route.href} href={route.href} style={styles.link}>
            <Text style={styles.linkTitle}>{route.label}</Text>
            <Text style={styles.linkDetail}>{route.detail}</Text>
          </Link>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 18,
    padding: 20
  },
  eyebrow: {
    color: "#5b6770",
    fontSize: 13,
    fontWeight: "700",
    textTransform: "uppercase"
  },
  title: {
    color: "#1f2933",
    fontSize: 32,
    fontWeight: "800"
  },
  description: {
    color: "#44515c",
    fontSize: 16,
    lineHeight: 23
  },
  statRow: {
    alignItems: "center",
    borderColor: "#d8d2c8",
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 14
  },
  statLabel: {
    color: "#44515c",
    fontSize: 15
  },
  statValue: {
    color: "#1f2933",
    fontSize: 16,
    fontWeight: "700"
  },
  linkList: {
    gap: 10
  },
  link: {
    borderColor: "#d8d2c8",
    borderRadius: 8,
    borderWidth: 1,
    padding: 16
  },
  linkTitle: {
    color: "#1f2933",
    fontSize: 17,
    fontWeight: "700"
  },
  linkDetail: {
    color: "#5b6770",
    fontSize: 14,
    marginTop: 4
  }
});
