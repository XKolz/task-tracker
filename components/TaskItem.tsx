import { Pressable, StyleSheet, Text, View } from "react-native";

import { Task } from "../types/task";

type TaskItemProps = {
  task: Task;
  onToggle: (taskId: string) => void;
};

export function TaskItem({ task, onToggle }: TaskItemProps) {
  const createdAt = new Date(task.createdAt).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });

  return (
    <Pressable
      onPress={() => onToggle(task.id)}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <View style={[styles.checkbox, task.completed && styles.checkboxChecked]}>
        {task.completed ? <Text style={styles.checkmark}>✓</Text> : null}
      </View>
      <View style={styles.content}>
        <Text style={[styles.title, task.completed && styles.titleCompleted]}>
          {task.title}
        </Text>
        <View style={styles.metaRow}>
          <Text style={styles.meta}>{task.completed ? "Completed" : "Active"}</Text>
          <View style={styles.dot} />
          <Text style={styles.meta}>Created {createdAt}</Text>
        </View>
      </View>
      <Text style={[styles.statePill, task.completed && styles.statePillCompleted]}>
        {task.completed ? "Done" : "Open"}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderColor: "#E2E8F0",
    borderRadius: 22,
    borderWidth: 1,
    flexDirection: "row",
    gap: 14,
    padding: 18,
  },
  cardPressed: {
    opacity: 0.88,
  },
  checkbox: {
    alignItems: "center",
    borderColor: "#94A3B8",
    borderRadius: 999,
    borderWidth: 2,
    height: 26,
    justifyContent: "center",
    width: 26,
  },
  checkboxChecked: {
    backgroundColor: "#0F766E",
    borderColor: "#0F766E",
  },
  checkmark: {
    color: "#F8FAFC",
    fontSize: 14,
    fontWeight: "700",
  },
  content: {
    flex: 1,
    gap: 6,
  },
  title: {
    color: "#0F172A",
    fontSize: 16,
    fontWeight: "700",
  },
  titleCompleted: {
    color: "#64748B",
    textDecorationLine: "line-through",
  },
  metaRow: {
    alignItems: "center",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  meta: {
    color: "#64748B",
    fontSize: 13,
  },
  dot: {
    backgroundColor: "#CBD5E1",
    borderRadius: 999,
    height: 4,
    width: 4,
  },
  statePill: {
    color: "#075985",
    backgroundColor: "#E0F2FE",
    borderRadius: 999,
    fontSize: 12,
    fontWeight: "700",
    overflow: "hidden",
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  statePillCompleted: {
    color: "#115E59",
    backgroundColor: "#CCFBF1",
  },
});
