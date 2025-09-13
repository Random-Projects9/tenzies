# Copilot Instructions for Tenzies (React + Vite)

## Project Overview
- This is a minimal React app scaffolded with Vite, implementing the Tenzies dice game.
- Main logic is in `src/App.jsx`, with a single child component `Die` in `src/components/Die.jsx`.
- Dice state is managed in `App.jsx` using React hooks; each die is an object with `value`, `isHeld`, and `id` (using `nanoid`).
- UI is styled via `src/App.css` and `src/index.css`.

## Architecture & Patterns
- **Component Structure:**
  - `App.jsx`: Manages game state, dice generation, rolling, and holding logic.
  - `Die.jsx`: Stateless button component, receives props for value, held state, and click handler.
- **State Management:**
  - All dice state is centralized in `App.jsx`.
  - Dice are updated immutably using `map` and spread syntax.
- **ID Generation:**
  - Uses `nanoid` for unique dice IDs.
- **Styling:**
  - Inline styles in `Die.jsx` for dynamic background color.
  - Global styles in CSS files.

## Developer Workflows
- **Start Dev Server:** `npm run dev` (or `yarn dev`)
- **Build for Production:** `npm run build`
- **Preview Production Build:** `npm run preview`
- **Lint:** `npm run lint` (uses ESLint with custom config in `eslint.config.js`)

## Conventions & Custom Rules
- **Linting:**
  - ESLint config ignores `dist/` and enforces no unused vars (except those starting with uppercase or underscore).
  - Uses `eslint-plugin-react-hooks` and `eslint-plugin-react-refresh` for React best practices and Vite compatibility.
- **File Structure:**
  - All source code is in `src/`, with assets in `src/assets/` and components in `src/components/`.
- **No TypeScript:**
  - Project is pure JS/JSX; no TypeScript or type-checking.
- **No Tests:**
  - No test framework or test files present.

## Integration Points
- **External Dependencies:**
  - React, ReactDOM, nanoid, Vite, ESLint, and related plugins.
- **Vite Plugins:**
  - Uses `@vitejs/plugin-react` for React HMR and build optimizations.

## Examples
- Dice generation: see `generateAllNewDice()` in `App.jsx`.
- Dice rendering: see `diceElements` mapping in `App.jsx`.
- Die click/hold logic: see `hold()` in `App.jsx` and button handler in `Die.jsx`.

## Key Files
- `src/App.jsx`, `src/components/Die.jsx`, `src/App.css`, `eslint.config.js`, `vite.config.js`, `package.json`

---
If any conventions or workflows are unclear, please ask for clarification or provide examples from the codebase for further documentation.
