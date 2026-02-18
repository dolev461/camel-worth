# Agent Coding Guidelines

This document outlines the coding standards, workflows, and best practices for AI agents (and human developers) working on the **Camel Worth** repository. Adherence to these guidelines ensures consistency, maintainability, and code quality.

## 1. Tech Stack Overview

-   **Framework:** React 19 (Vite)
-   **Language:** TypeScript 5.x (Strict Mode)
-   **Styling:** Tailwind CSS 3.x
-   **Icons:** Lucide React
-   **Linting:** ESLint 9 (Flat Config)
-   **Package Manager:** NPM

## 2. Development Workflow

### Build & Run Commands

All commands are run from the project root.

-   **Start Development Server:**
    ```bash
    npm run dev
    ```
    *Runs Vite in development mode.*

-   **Build for Production:**
    ```bash
    npm run build
    ```
    *Runs `tsc` for type checking followed by `vite build`.*

-   **Preview Production Build:**
    ```bash
    npm run preview
    ```

### Linting & Code Quality

-   **Run Linter:**
    ```bash
    npm run lint
    ```
    *Executes `eslint .` to check all files.*

-   **Fix Lint Issues:**
    Currently, there is no automatic fix script configured. Manually address issues reported by `npm run lint`.

### Testing

**Status:** No testing framework (Jest/Vitest) is currently configured.
*   **Action for Agents:** Do not attempt to run tests. Rely on `npm run build` (which includes type checking) and `npm run lint` to verify code integrity.
*   **Future:** If tasked with adding tests, recommend `vitest` for compatibility with Vite.

## 3. Project Structure

```
src/
├── assets/         # Static assets (images, etc.)
├── components/     # Reusable UI components (PascalCase)
│   ├── CamelCard.tsx
│   ├── Questionnaire.tsx
│   └── ...
├── lib/            # Business logic, utilities, types
│   ├── calculator.ts   # Core calculation logic
│   ├── data.ts         # Static data/constants
│   └── types.ts        # TypeScript interfaces/types
├── App.tsx         # Main application component
├── main.tsx        # Entry point
└── index.css       # Global styles & Tailwind directives
```

## 4. Code Style & Conventions

### TypeScript

-   **Strict Typing:** Always define types. Avoid `any`. Use `unknown` if the type is truly uncertain, then narrow it.
-   **Interfaces vs Types:** Use `interface` for object definitions that might be extended. Use `type` for unions, intersections, or primitives.
-   **Imports:**
    *   Group imports: External libraries -> Internal components -> Internal lib/types -> Assets/Styles.
    *   Use explicit type imports: `import type { CamelType } from './lib/types';`.

### React Components

-   **Functional Components:** Use functional components with hooks.
    ```tsx
    // Good
    export function MyComponent({ prop }: Props) { ... }
    
    // Avoid
    const MyComponent: React.FC<Props> = ({ prop }) => { ... }
    ```
-   **Hooks:**
    *   Use built-in hooks (`useState`, `useEffect`, `useMemo`, `useCallback`).
    *   Follow the "Rules of Hooks" (top-level only).
-   **Props:**
    *   Destructure props in the function signature.
    *   Define a `Props` interface for component props.

### Tailwind CSS Styling

-   **Utility First:** Use utility classes for styling. Avoid writing custom CSS in `index.css` unless necessary for global resets or complex animations.
-   **Ordering:** Follow a logical order (Layout -> Box Model -> Typography -> Visuals -> Misc).
    *   *Example:* `className="flex items-center justify-center p-4 bg-white text-black rounded-lg shadow-md"`
-   **Conditionals:** Use `clsx` or template literals for conditional classes.
    *   *Example:* `` className={`p-4 ${isActive ? 'bg-blue-500' : 'bg-gray-200'}`} ``
-   **Dark Mode:** Support dark mode using the `dark:` prefix.
    *   *Example:* `bg-white dark:bg-slate-900`

### Naming Conventions

-   **Files:**
    *   Components: `PascalCase.tsx` (e.g., `CamelCard.tsx`)
    *   Utilities/Hooks: `camelCase.ts` (e.g., `calculator.ts`, `useTheme.ts`)
-   **Variables/Functions:** `camelCase`
-   **Components:** `PascalCase`
-   **Constants:** `UPPER_SNAKE_CASE` (e.g., `CAMEL_TYPES`)
-   **Types/Interfaces:** `PascalCase`

### State Management

-   **Local State:** Use `useState` for component-level state.
-   **Prop Drilling:** Acceptable for shallow depths (1-2 levels).
-   **Context:** Use `createContext` for global state like Theme or Auth if needed (currently Theme is handled in `App.tsx`).

## 5. Error Handling

-   **UI:** Fail gracefully. Use conditional rendering to hide/show parts of the UI if data is missing.
-   **Logic:** Use defensive programming. Check for `null` or `undefined` before accessing properties, especially with optional data.
    *   *Example:* `camel?.baseValue ?? 0`

## 6. Implementation Guidelines for Agents

When implementing features or fixing bugs:

1.  **Read Context:** Always read related files first (`types.ts`, parent components) to understand the data flow.
2.  **Verify Types:** Check `src/lib/types.ts` before creating new types. Reuse existing ones.
3.  **Follow Patterns:** Mimic the structure of existing components (e.g., look at `CamelCard.tsx` when creating a new card component).
4.  **No "Magic Numbers":** Extract constants to `src/lib/data.ts` or a local constant if specific to the file.
5.  **Lint Check:** Always run `npm run lint` before finishing a task to ensure no syntax or style errors were introduced.
6.  **Build Check:** Run `npm run build` to verify type safety across the entire project.

## 7. Example: Adding a New Component

To add a new component `NewFeature.tsx`:

1.  Create `src/components/NewFeature.tsx`.
2.  Define props interface:
    ```tsx
    interface NewFeatureProps {
      title: string;
      isActive?: boolean;
    }
    ```
3.  Implement component using Tailwind:
    ```tsx
    export function NewFeature({ title, isActive = false }: NewFeatureProps) {
      return (
        <div className="p-4 border rounded-lg bg-white dark:bg-slate-800">
          <h2 className="text-xl font-bold">{title}</h2>
          {isActive && <span className="text-green-500">Active</span>}
        </div>
      );
    }
    ```
4.  Export and import in parent (e.g., `App.tsx`).
