# React Foundations Instructor Workspace

Instructor materials and runnable examples for teaching React foundations and a task-manager workshop. The workspace separates lesson plans, presentation material, and application code so each resource has one clear home.

## Repository Structure

```text
foundations-profesor/
├── README.md
├── docs/
│   └── class-guides/
│       ├── CLASS_GUIDE.md
│       └── TASK_MANAGER_CLASS.md
├── presentations/
│   └── react-theory.html
├── react-class-demo/
│   ├── index.html
│   ├── task-manager-lab.html
│   ├── package.json
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── task-manager-lab.jsx
│       ├── task-manager-lab-main.jsx
│       └── task-manager-lab.css
└── .vscode/
    └── tasks.json
```

## Materials

### Class Guides

- [React Foundations Instructor Script](docs/class-guides/CLASS_GUIDE.md): the complete foundations class, including Vite setup, React concepts, a course counter, and the staged task-manager workshop.
- [Task Manager Class](docs/class-guides/TASK_MANAGER_CLASS.md): a focused three-hour class. It presents the finished component lab first, then builds the student task manager one behavior at a time.

### Presentation

- [React Theory Presentation](presentations/react-theory.html): a standalone browser slide deck covering rendering, JSX, components, props, state, events, lists, keys, immutable updates, and shared state.

Open the HTML file directly in a browser. Use the arrow controls or keyboard navigation, and enable speaker notes from the presentation toolbar.

### React Application

The [React classroom demo](react-class-demo/README.md) is a Vite app with two entry points:

| Page | URL | Purpose |
| --- | --- | --- |
| Student app | `http://localhost:5175/` | Live coding in `src/App.jsx` |
| Task Manager Component Lab | `http://localhost:5175/task-manager-lab.html` | Finished app with interactive component, props, and state inspection |

The component lab is a presentation tool. Its boundary selection and inspector state are intentionally separate from the simpler task manager students build in `src/App.jsx`.

## Requirements

- Node.js 22.12 or a newer supported LTS release
- npm
- A modern browser
- VS Code recommended

Confirm the tools are available:

```bash
node --version
npm --version
```

## Quick Start

From the repository root:

```bash
npm --prefix react-class-demo install
npm --prefix react-class-demo run dev -- --port 5175
```

Then open:

```text
http://localhost:5175/task-manager-lab.html
```

The VS Code task **Run component teaching lab** runs the same development server on port 5175.

## Teaching Workflows

### Dedicated Task Manager Class

1. Open [Task Manager Class](docs/class-guides/TASK_MANAGER_CLASS.md).
2. Start the Vite development server.
3. Present the finished lab at `/task-manager-lab.html` in this order: Finished app, Components, Props, State & events.
4. Move to the student app at `/` and build in `react-class-demo/src/App.jsx`.
5. Use Section 4 of the full class guide for the cumulative code chunks.
6. Finish with behavior testing, linting, and a production build.

### Full React Foundations Class

1. Open [React Foundations Instructor Script](docs/class-guides/CLASS_GUIDE.md).
2. Use the theory presentation for short explanations and discussion.
3. Live-code the course counter in the student app.
4. Continue into the staged task-manager workshop.

The presentation is intended to support the exercises, not to add another full lecture before coding.

## Project Commands

Run commands from the repository root with `npm --prefix react-class-demo`, or change into `react-class-demo` first.

```bash
npm --prefix react-class-demo run dev -- --port 5175
npm --prefix react-class-demo run lint
npm --prefix react-class-demo run build
npm --prefix react-class-demo run preview
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite with hot module replacement |
| `npm run lint` | Check JavaScript and JSX with ESLint |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## Key Application Files

| File | Responsibility |
| --- | --- |
| `react-class-demo/index.html` | Student app HTML entry |
| `react-class-demo/src/main.jsx` | Mounts the student React tree |
| `react-class-demo/src/App.jsx` | Main student live-coding component |
| `react-class-demo/src/index.css` | Student app global styles |
| `react-class-demo/task-manager-lab.html` | Component lab HTML entry |
| `react-class-demo/src/task-manager-lab-main.jsx` | Mounts the component lab |
| `react-class-demo/src/task-manager-lab.jsx` | Working task manager and teaching inspector |
| `react-class-demo/src/task-manager-lab.css` | Component lab styles |

## Task Manager Behavior

The baseline task manager supports:

- Adding a trimmed, nonempty task
- Toggling one task by its stable ID
- Deleting one task by its stable ID
- Filtering by All, Active, or Completed
- Deriving the remaining count from task state
- Displaying an empty filtered state

Tasks reset on refresh in the baseline lesson. Persistence with `localStorage` is an optional extension.

## Validation

Before class or after changing application code, run:

```bash
npm --prefix react-class-demo run lint
npm --prefix react-class-demo run build
```

Also test both pages manually, check the browser console, use keyboard navigation, and narrow the viewport to approximately 375px.

## Troubleshooting

- **`npm` is not found:** install a current Node.js LTS release and reopen the terminal.
- **`package.json` is not found:** run commands from `react-class-demo/` or use the `npm --prefix react-class-demo` form.
- **Port 5175 is occupied:** stop the existing server or choose another port and update the URL accordingly.
- **Blank page:** check both the Vite terminal and browser console for the first error.
- **Student edits affect the wrong page:** edit `src/App.jsx` for `/`; the teaching lab has its own entry and component files.
- **Refresh removes tasks:** this is expected until persistence is implemented.
