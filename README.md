# Zane.AI (React + Tailwind)

An interactive rebuild of my **Zane.AI** USERDES design for Web Programming (Activity 6), built with React, Vite, and Tailwind CSS.

## What It Does
- **Login & Sign Up (`AuthCard.jsx`):** Checks for empty inputs and lets you switch between Login, Sign Up, or a quick Microsoft demo sign-in.
- **Zane's Chat Stage (`DialogueBox.jsx`):** Lets you send messages to Zane and flip through replies using the left and right arrows.
- **Sliding Notes Notebook (`NotesDrawer.jsx` & `NoteItem.jsx`):** Opens from the triangle pull-tab on the right so you can check off, edit, add, delete, and filter tasks (**All**, **Active**, **Done**).

## React Concepts Used
- **Components (`src/components/`):** Split the screen into 4 separate files instead of putting everything in `App.jsx`.
- **Props:** Passed data and button clicks from `App.jsx` down into the child components.
- **`.map()` & `key`:** Displayed the notes list automatically from an array of objects.
- **`useState`:** Kept track of login status, chat messages, open/closed drawer state, notes, and filter tabs.

## How to Run
```bash
git clone [https://github.com/realclasslassie/zane-ai-react.git](https://github.com/realclasslassie/zane-ai-react.git)
cd zane-ai-react
npm install
npm run dev
```

## Author
**Kimie Lorine P. Escamos** — BSIT (IT251), Asia Pacific College
