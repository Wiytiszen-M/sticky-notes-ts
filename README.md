# Sticky Notes

Single-page sticky notes application built with React and TypeScript.

## Features

- Create notes
- Move notes by dragging
- Resize notes by dragging
- Delete notes by dragging them over a trash zone
- Edit note text
- Bring notes to front when selected
- Change note colors
- Persist notes in localStorage

## Architecture

The application is centered around a `Board` component that owns the notes state. Each note is modeled as a typed object containing its position, size, text, color, and z-index. The board is responsible for creating, updating, moving, resizing, deleting, focusing, and persisting notes.

Each `Note` renders a single note and handles pointer-based interactions such as dragging and resizing.the app calculates movement and resize values.

Shared values such as default sizes, resize limits, colors, and storage keys are kept in constants. Reusable logic such as clamping values and detecting rectangle intersections is isolated in utility functions. This keeps the implementation simple, typed, and maintainable within the scope of the challenge.

## Tech Stack

- React
- TypeScript
- Vite
- CSS Modules

## Running the project

```bash
pnpm install
pnpm dev
```
