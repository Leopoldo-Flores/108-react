# React Classroom Demo

This Vite app supports the React foundations lessons. It contains two browser entry points that share the same React installation but use separate component trees.

## Entry Points

| URL | HTML entry | React entry | Purpose |
| --- | --- | --- | --- |
| `/` | `index.html` | `src/main.jsx` | Student live-coding app using `src/App.jsx` |
| `/task-manager-lab.html` | `task-manager-lab.html` | `src/task-manager-lab-main.jsx` | Finished interactive teaching lab |

The task-manager lab uses `src/task-manager-lab.jsx` and `src/task-manager-lab.css`. Its component inspection controls are teaching tools and are not required in the student app.

## Commands

Run these from this folder:

```bash
npm install
npm run dev -- --port 5175
npm run lint
npm run build
npm run preview
```

The development pages are available at:

- `http://localhost:5175/`
- `http://localhost:5175/task-manager-lab.html`

See the [workspace README](../README.md) for the complete repository map and teaching workflows.
