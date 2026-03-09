# Task Tracker

Small React Native task tracking app built with Expo and TypeScript for the assessment brief.

## Setup

```bash
npm install
npx expo start
```

Node `20.19.4+` is recommended for the Expo SDK version used here.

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

No additional UI library was used because the app is small enough to keep the interface clear with core React Native components.

## Project structure

- `App.tsx`: main screen composition and UI states
- `hooks/useTasks.ts`: task loading, persistence, filtering, and mutations
- `components/*`: reusable presentational pieces for input, filters, and list items
- `types/task.ts`: shared task types

## What I would improve with more time

- Add edit and delete actions for tasks
- Add lightweight tests for the task hook and validation behavior
- Improve accessibility with better focus handling and screen reader labels
- Add optional due dates or task grouping if the product scope grows
