# AeroMatch Frontend Client

This is the front-end React application for the AeroMatch Car Research Platform, built on **Vite**, **Tailwind CSS v4**, and **Lucide React** icons.

---

## 🎨 UI Architecture

The frontend is a single-page application (SPA) with view state transition controls:

```
App.jsx (Main View State Controller)
├── Quiz.jsx (Preference Profiler Quiz steps 1 to 3)
├── Loader.jsx (Glassmorphism scoring transition display)
└── ResultMatrix.jsx (Decision Matrix results grid)
    ├── CarCard.jsx (Recommended car specs, trades-offs & owner sentiment reviews)
    └── ConfidenceCompanion.jsx (Interactive dealership companion and confidence checklist)
```

*   **App.jsx**: Manages transitioning between the Profiler Quiz (`quiz`), calculation simulation (`loading`), and result showcase (`results`) states. Handles API requests.
*   **Quiz.jsx**: A multi-step form capturing target budget limits, commute conditions, and absolute priority.
*   **Loader.jsx**: Displays animated micro-copy transitions (e.g. *"Culling low-safety candidates..."*, *"Parsing owner review sentiments..."*) matching the backend scoring pipeline.
*   **ResultMatrix.jsx**: Displays the customized recommendations, highlights culler exemptions, and embeds the Dealership Companion.
*   **CarCard.jsx**: Provides specifications comparison, owner reviews, and compromises of individual vehicles.
*   **ConfidenceCompanion.jsx**: Boosts buying confidence through customized dealership questions and next-step checklist gauges.

---

## 💅 Styling and Theme (Tailwind CSS v4)

This application uses Tailwind CSS v4 via `@tailwindcss/vite`.
*   **Config Location**: [vite.config.js](vite.config.js) loads the `@tailwindcss/vite` plugin.
*   **Style Imports**: Core configurations are declared inside [src/index.css](src/index.css) using native `@import "tailwindcss";` syntax.
*   **Theme**: Optimized with a premium dark-mode aesthetic utilizing rich slate gradients, indigo interactive states, and glowing backdrop filters.

---

## ⚙️ Environment Configuration

Define client environment parameters in the `client/.env` file:
```env
VITE_API_URL=http://localhost:5000/api/recommendations
```

Vite loads variables prefixed with `VITE_` at build time. They are accessible in the code via `import.meta.env.VITE_API_URL`.

---

## 🛠️ Development & Production Commands

### Start local Vite dev server:
```bash
npm run dev
```
Starts development server on `http://localhost:5173` with Hot Module Replacement (HMR).

### Compile production build:
```bash
npm run build
```
Compiles and minimizes frontend assets into `dist/`. The output folder is structured as follows:
- `dist/index.html`: Entry file.
- `dist/assets/`: Minimized static CSS/JS chunks.

### Run ESLint validation:
```bash
npm run lint
```
