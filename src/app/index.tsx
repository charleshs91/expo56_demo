import { Text, View } from "react-native";

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center bg-slate-950 px-6">
      <View className="w-full max-w-sm rounded-3xl border border-white/10 bg-slate-900 px-6 py-8">
        <Text className="text-center text-sm font-semibold uppercase tracking-[3px] text-cyan-300">
          Uniwind Ready
        </Text>
        <Text className="mt-3 text-center text-3xl font-bold text-white">
          Expo 56 utility classes are wired up.
        </Text>
        <Text className="mt-4 text-center text-base leading-6 text-slate-300">
          Edit{" "}
          <Text className="font-semibold text-white">src/app/index.tsx</Text>{" "}
          and use `className` on React Native components.
        </Text>
      </View>
    </View>
  );
}
