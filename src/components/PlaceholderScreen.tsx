import { Link, type Href } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

type PlaceholderScreenProps = {
  title: string;
  body: string;
  nextHref: Href;
  nextLabel: string;
};

export function PlaceholderScreen({ title, body, nextHref, nextLabel }: PlaceholderScreenProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.body}>{body}</Text>
      <Link href={nextHref} style={styles.link}>
        {nextLabel}
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 18,
    justifyContent: "center",
    padding: 24
  },
  title: {
    color: "#1f2933",
    fontSize: 28,
    fontWeight: "800"
  },
  body: {
    color: "#44515c",
    fontSize: 16,
    lineHeight: 24
  },
  link: {
    alignSelf: "flex-start",
    borderColor: "#1f2933",
    borderRadius: 8,
    borderWidth: 1,
    color: "#1f2933",
    fontSize: 16,
    fontWeight: "700",
    paddingHorizontal: 16,
    paddingVertical: 12
  }
});
