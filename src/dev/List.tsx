import {
  LegendList,
  LegendListRef,
  LegendListRenderItemProps,
} from "@legendapp/list/react-native";
import { ReactNode, useRef } from "react";
import { Text } from "react-native";

import { InteractiveListItem } from "@/atoms/list/InteractiveListItem";
import { ListDivider } from "@/atoms/list/ListDivider";

export const List = () => {
  const listRef = useRef<LegendListRef | null>(null);

  const data: number[] = generateNumbers(100);

  const renderItem = ({
    item,
  }: LegendListRenderItemProps<number>): ReactNode => {
    return (
      <InteractiveListItem>
        <Text className="px-4 py-3">{`Item at ${item}`}</Text>
      </InteractiveListItem>
    );
  };

  return (
    <LegendList
      data={data}
      keyExtractor={(item) => `${item}`}
      recycleItems={true}
      renderItem={renderItem}
      ref={listRef}
      ItemSeparatorComponent={() => <ListDivider />}
    />
  );
};

const generateNumbers = (n: number) => {
  return Array.from({ length: n }, (_, index) => index);
};
