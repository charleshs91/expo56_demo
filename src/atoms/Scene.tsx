import { View, ViewProps } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export const Scene = ({ children, className, style, ...props }: ViewProps) => {
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View
      {...props}
      className={className}
      style={[{ flex: 1, paddingTop: safeAreaInsets.top }, style]}
    >
      {children}
    </View>
  );
};
