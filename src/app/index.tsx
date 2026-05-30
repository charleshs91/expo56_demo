import { Scene } from "@/atoms/Scene";
import { List } from "@/dev/List";
import { Stack } from "expo-router";

export default function HomeScreen() {
  return (
    <Scene>
      <Stack.Screen options={{ headerShown: false }} />
      <List />
    </Scene>
  );
}
