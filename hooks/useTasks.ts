import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useMemo, useState } from "react";

import { Task, TaskFilter } from "../types/task";

const STORAGE_KEY = "task-tracker/tasks";

const sortTasks = (tasks: Task[]) =>
  [...tasks].sort(
    (left, right) =>
      new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime(),
  );

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<TaskFilter>("all");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadTasks = async () => {
      try {
        const storedTasks = await AsyncStorage.getItem(STORAGE_KEY);

        if (storedTasks) {
          const parsedTasks = JSON.parse(storedTasks) as Task[];
          setTasks(sortTasks(parsedTasks));
        }
      } catch (error) {
        console.error("Failed to load tasks", error);
      } finally {
        setIsLoading(false);
      }
    };

    void loadTasks();
  }, []);

  useEffect(() => {
    if (isLoading) {
      return;
    }

    const persistTasks = async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
      } catch (error) {
        console.error("Failed to save tasks", error);
      }
    };

    void persistTasks();
  }, [isLoading, tasks]);

  const addTask = (title: string) => {
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      return false;
    }

    const nextTask: Task = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      title: trimmedTitle,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    setTasks((currentTasks) => [nextTask, ...currentTasks]);
    return true;
  };

  const toggleTask = (taskId: string) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const filteredTasks = useMemo(() => {
    if (filter === "active") {
      return tasks.filter((task) => !task.completed);
    }

    if (filter === "completed") {
      return tasks.filter((task) => task.completed);
    }

    return tasks;
  }, [filter, tasks]);

  const counts = useMemo(
    () => ({
      all: tasks.length,
      active: tasks.filter((task) => !task.completed).length,
      completed: tasks.filter((task) => task.completed).length,
    }),
    [tasks],
  );

  return {
    addTask,
    counts,
    filter,
    filteredTasks,
    isLoading,
    setFilter,
    toggleTask,
  };
}
