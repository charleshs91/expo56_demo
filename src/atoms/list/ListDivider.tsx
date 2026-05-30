import { ReactNode } from "react";
import { View } from "react-native";

interface Props {
  className?: string;
}

/**
 * A divider for a list.
 */
export const ListDivider = ({ className }: Props): ReactNode => {
  const baseClass = "h-px bg-gray-200 mx-2";

  return (
    <View>
      <View className={`${baseClass} ${className}`} />
    </View>
  );
};
