import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { FilterTabs } from "./components/FilterTabs";
import { TaskInput } from "./components/TaskInput";
import { TaskItem } from "./components/TaskItem";
import { useTasks } from "./hooks/useTasks";

export default function App() {
  const {
    addTask,
    counts,
    filter,
    filteredTasks,
    isLoading,
    setFilter,
    toggleTask,
  } = useTasks();

  const completionRate =
    counts.all === 0 ? 0 : Math.round((counts.completed / counts.all) * 100);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={[
          styles.container,
          Platform.OS === "android" && styles.androidContainer,
        ]}
      >
        <View style={styles.hero}>
          <View style={styles.heroTopRow}>
            <View style={styles.heroTextWrap}>
              <Text style={styles.eyebrow}>Task Tracker</Text>
              <Text style={styles.title}>Keep your day under control.</Text>
            </View>
          </View>
          <Text style={styles.subtitle}>
            Add tasks, update progress, and keep your list after restarting the
            app.
          </Text>
          <View style={styles.progressRow}>
            <View style={styles.progressCopy}>
              <Text style={styles.progressTitle}>Progress</Text>
              <Text style={styles.progressText}>
                {counts.completed} of {counts.all} tasks completed
              </Text>
            </View>
            <View style={styles.progressBadge}>
              <Text style={styles.progressBadgeValue}>{completionRate}%</Text>
              <Text style={styles.progressBadgeLabel}>Done</Text>
            </View>
          </View>
          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{counts.all}</Text>
              <Text style={styles.statLabel}>Total</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{counts.active}</Text>
              <Text style={styles.statLabel}>Active</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{counts.completed}</Text>
              <Text style={styles.statLabel}>Completed</Text>
            </View>
          </View>
        </View>

        <TaskInput onSubmit={addTask} />
        <FilterTabs
          counts={counts}
          selectedFilter={filter}
          onSelect={setFilter}
        />

        <FlatList
          data={filteredTasks}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <TaskItem task={item} onToggle={toggleTask} />
          )}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <View style={styles.emptyIcon}>
                <Text style={styles.emptyIconText}>
                  {isLoading ? "..." : "0"}
                </Text>
              </View>
              <Text style={styles.emptyTitle}>
                {isLoading ? "Loading tasks..." : "Nothing in this view yet"}
              </Text>
              <Text style={styles.emptyText}>
                {isLoading
                  ? "Reading your saved task list."
                  : filter === "all"
                    ? "Create your first task above and start tracking your day."
                    : "Switch filters or add a new task to populate this section."}
              </Text>
            </View>
          }
          showsVerticalScrollIndicator={false}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F4F7FB",
  },
  container: {
    flex: 1,
    backgroundColor: "#F4F7FB",
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    gap: 16,
  },
  androidContainer: {
    paddingTop: (StatusBar.currentHeight ?? 0) + 16,
  },
  hero: {
    backgroundColor: "#102A43",
    borderRadius: 28,
    gap: 14,
    padding: 22,
    shadowColor: "#0F172A",
    shadowOffset: {
      width: 0,
      height: 12,
    },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 6,
  },
  heroTopRow: {
    alignItems: "flex-start",
    gap: 6,
  },
  heroTextWrap: {
    width: "100%",
  },
  eyebrow: {
    color: "#7DD3FC",
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  title: {
    color: "#F8FAFC",
    fontSize: 25,
    fontWeight: "800",
    lineHeight: 30,
  },
  subtitle: {
    color: "#C9D7E4",
    fontSize: 14,
    lineHeight: 22,
  },
  progressRow: {
    alignItems: "center",
    backgroundColor: "#16324F",
    borderColor: "#264E73",
    borderRadius: 20,
    borderWidth: 1,
    flexDirection: "row",
    gap: 12,
    justifyContent: "space-between",
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  progressCopy: {
    flex: 1,
    gap: 4,
  },
  progressTitle: {
    color: "#F8FAFC",
    fontSize: 14,
    fontWeight: "700",
  },
  progressText: {
    color: "#9FB3C8",
    fontSize: 12,
    lineHeight: 18,
  },
  progressBadge: {
    alignItems: "center",
    backgroundColor: "#F8FAFC",
    borderColor: "#D7E3F0",
    borderRadius: 20,
    borderWidth: 1,
    minWidth: 86,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  progressBadgeValue: {
    color: "#102A43",
    fontSize: 15,
    fontWeight: "800",
  },
  progressBadgeLabel: {
    color: "#486581",
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
  },
  statsRow: {
    flexDirection: "row",
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#16324F",
    borderColor: "#264E73",
    borderRadius: 18,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  statValue: {
    color: "#F8FAFC",
    fontSize: 24,
    fontWeight: "800",
  },
  statLabel: {
    color: "#9FB3C8",
    fontSize: 12,
    fontWeight: "600",
    marginTop: 4,
  },
  listContent: {
    flexGrow: 1,
    gap: 12,
    paddingBottom: 32,
  },
  emptyState: {
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    gap: 10,
    marginTop: 12,
    padding: 28,
  },
  emptyIcon: {
    alignItems: "center",
    backgroundColor: "#E0F2FE",
    borderRadius: 999,
    height: 64,
    justifyContent: "center",
    width: 64,
  },
  emptyIconText: {
    color: "#0369A1",
    fontSize: 22,
    fontWeight: "800",
  },
  emptyTitle: {
    color: "#0F172A",
    fontSize: 18,
    fontWeight: "700",
    marginTop: 2,
  },
  emptyText: {
    color: "#64748B",
    fontSize: 15,
    lineHeight: 22,
    textAlign: "center",
    maxWidth: 280,
  },
});
