import { useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

type TaskInputProps = {
  onSubmit: (value: string) => boolean;
};

export function TaskInput({ onSubmit }: TaskInputProps) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const trimmedValue = value.trim();

  const handleSubmit = () => {
    const wasCreated = onSubmit(value);

    if (!wasCreated) {
      setError("Task title cannot be empty.");
      return;
    }

    setValue("");
    setError("");
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.header}>
        <Text style={styles.label}>Add a task</Text>
        <Text style={styles.helper}>Clear, short titles work best.</Text>
      </View>
      <View style={styles.row}>
        <TextInput
          placeholder="What needs to be done?"
          placeholderTextColor="#94A3B8"
          style={styles.input}
          value={value}
          onChangeText={(text) => {
            setValue(text);
            if (error) {
              setError("");
            }
          }}
          onSubmitEditing={handleSubmit}
          returnKeyType="done"
        />
        <Pressable
          disabled={!trimmedValue}
          onPress={handleSubmit}
          style={({ pressed }) => [
            styles.button,
            !trimmedValue && styles.buttonDisabled,
            pressed && trimmedValue && styles.buttonPressed,
          ]}
        >
          <Text style={styles.buttonText}>Add</Text>
        </Pressable>
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    gap: 10,
    padding: 18,
  },
  header: {
    gap: 3,
  },
  label: {
    color: "#0F172A",
    fontSize: 16,
    fontWeight: "700",
  },
  helper: {
    color: "#64748B",
    fontSize: 13,
  },
  row: {
    flexDirection: "row",
    gap: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#D8E1EA",
    borderRadius: 16,
    backgroundColor: "#F8FAFC",
    color: "#0F172A",
    fontSize: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  button: {
    alignItems: "center",
    backgroundColor: "#0F766E",
    borderRadius: 16,
    justifyContent: "center",
    minWidth: 84,
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  buttonDisabled: {
    backgroundColor: "#94A3B8",
  },
  buttonPressed: {
    opacity: 0.88,
  },
  buttonText: {
    color: "#F8FAFC",
    fontSize: 16,
    fontWeight: "700",
  },
  error: {
    color: "#B91C1C",
    fontSize: 14,
    marginTop: -2,
  },
});
