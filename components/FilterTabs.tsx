import { Pressable, StyleSheet, Text, View } from "react-native";

import { TaskFilter } from "../types/task";

type FilterTabsProps = {
  counts: Record<TaskFilter, number>;
  selectedFilter: TaskFilter;
  onSelect: (filter: TaskFilter) => void;
};

const filters: TaskFilter[] = ["all", "active", "completed"];

export function FilterTabs({
  counts,
  selectedFilter,
  onSelect,
}: FilterTabsProps) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.heading}>Browse tasks</Text>
      <View style={styles.container}>
      {filters.map((filter) => {
        const isSelected = filter === selectedFilter;

        return (
          <Pressable
            key={filter}
            onPress={() => onSelect(filter)}
            style={({ pressed }) => [
              styles.tab,
              isSelected && styles.selectedTab,
              pressed && styles.pressedTab,
            ]}
          >
            <Text style={[styles.label, isSelected && styles.selectedLabel]}>
              {filter[0].toUpperCase()}
              {filter.slice(1)} ({counts[filter]})
            </Text>
          </Pressable>
        );
      })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 10,
  },
  heading: {
    color: "#334155",
    fontSize: 15,
    fontWeight: "700",
  },
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  tab: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#D6E0EA",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  selectedTab: {
    backgroundColor: "#102A43",
    borderColor: "#102A43",
  },
  pressedTab: {
    opacity: 0.85,
  },
  label: {
    color: "#334155",
    fontSize: 14,
    fontWeight: "700",
  },
  selectedLabel: {
    color: "#F8FAFC",
  },
});
