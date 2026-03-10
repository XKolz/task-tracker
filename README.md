# Task Tracker

React Native task tracking app built with Expo and TypeScript.

## Setup

```bash
npm install
npx expo start
```

## Features

- View a list of tasks
- Create a new task
- Prevent empty task creation
- Mark tasks as complete or incomplete
- Filter tasks by `All`, `Active`, and `Completed`
- Persist tasks locally with AsyncStorage

## Libraries used

- `expo`: standard Expo runtime and tooling for running the app quickly
- `typescript`: static typing and clearer component contracts
- `@react-native-async-storage/async-storage`: local persistence so tasks survive app restarts

## Project structure

- `App.tsx`: main screen composition and UI states
- `hooks/useTasks.ts`: task loading, persistence, filtering, and mutations
- `components/*`: reusable presentational pieces for input, filters, and list items
- `types/task.ts`: shared task types
