import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return (
    <>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: "#f7f4ef" },
          headerTintColor: "#1f2933",
          contentStyle: { backgroundColor: "#fffdf8" }
        }}
      >
        <Stack.Screen name="index" options={{ title: "Library" }} />
        <Stack.Screen name="editor" options={{ title: "Script Editor" }} />
        <Stack.Screen name="studio" options={{ title: "Studio" }} />
        <Stack.Screen name="preview" options={{ title: "Preview" }} />
        <Stack.Screen name="player" options={{ title: "Player" }} />
        <Stack.Screen name="settings" options={{ title: "Settings" }} />
      </Stack>
      <StatusBar style="dark" />
    </>
  );
}
