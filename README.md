# Zane.AI — React + Vite + Tailwind CSS

An interactive, component-based rebuild of my **Zane.AI** USERDES prototype for Web Programming (Activity 6). Styled with Tailwind CSS to match the original dark neon-indigo and magenta interface.

## Features

- **Login & Sign Up Screen (`AuthCard.jsx`):** Controlled authentication form with mode switching, empty-field validation, and instant demo sign-in.
- **Interactive Dialogue Stage (`DialogueBox.jsx`):** Character nameplate, gradient dialogue box, previous/next slide navigation arrows, and a live chat input bar.
- **Sliding Ruled-Notebook Drawer (`NotesDrawer.jsx` & `NoteItem.jsx`):** Pull-tab drawer with custom square checkboxes, inline note editing, adding/deleting tasks, and **All / Active / Done** filter tabs.

## React Concepts Applied

- **Component Architecture (`src/components/`):** Split into 4 reusable components (`AuthCard`, `DialogueBox`, `NotesDrawer`, and `NoteItem`).
- **Props & Object Destructuring:** Passes state values and event handlers cleanly from `App.jsx` to child components.
- **Dynamic List Rendering:** Uses `.map()` with unique `key` props (`key={note.id}`) to render task rows from an array of objects.
- **State Management (`useState` & Lifting State Up):** Manages authentication status, dialogue slides, drawer visibility, note items, and active filter tabs.

## Tech Stack

- **Framework:** React 19 + Vite
- **Styling:** Tailwind CSS (`@tailwindcss/vite`)
- **Version Control:** Git & GitHub

## Project Structure

```text
src/
├── components/
│   ├── AuthCard.jsx
│   ├── DialogueBox.jsx
│   ├── NoteItem.jsx
│   └── NotesDrawer.jsx
├── App.jsx
├── index.css
└── main.jsx
