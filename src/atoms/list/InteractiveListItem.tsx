import { ReactNode } from "react";
import { Pressable, PressableProps } from "react-native";

interface Props extends Omit<PressableProps, "children" | "className"> {
  children: ReactNode;
  className?: string;
}

export const InteractiveListItem = ({ children, className }: Props) => {
  const baseClass = "active:opacity-70 active:bg-gray-200";

  return (
    <Pressable className={`${baseClass} ${className}`}>{children}</Pressable>
  );
};
