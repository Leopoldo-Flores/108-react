# React Foundations: Instructor Script

## Class Overview

**Audience:** Students who know basic HTML, CSS, JavaScript functions, arrays, objects, and modules.

**Duration:** Approximately 4 hours (235 minutes), including a short break. Section 4 alone is a 125-minute workshop for students who have completed Parts 1-3. For two meetings, teach Parts 1-3 first, then the task manager and wrap-up.

**Outcome:** Students create a React app, explain components and props, manage state and events, and build a task manager with adding, completing, filtering, and deleting tasks.

**Teaching rhythm:** Explain one concept, demonstrate it, ask students to predict the result, then let them change the code.

| Section               | Time    | Deliverable                                     |
| --------------------- | ------- | ----------------------------------------------- |
| 1. React app creation | 20 min  | Running Vite app                                |
| 2. React basics       | 35 min  | Component and rendering vocabulary              |
| 3. Concepts example   | 30 min  | Interactive course counter                      |
| Break                 | 10 min  |                                                 |
| 4. Task manager       | 125 min | Working task app, built in eight visible stages |
| Wrap-up               | 15 min  | Review and independent challenge                |

## Before Class

- Install a current Node.js LTS release that satisfies Vite's requirements. Use Node 22.12+ or a newer supported LTS release.
- Confirm `node --version` and `npm --version` work in the terminal.
- Have VS Code and a modern browser available.
- Test the creation commands before class; the initial setup requires internet access.
- Ask students to keep the browser console and terminal visible when troubleshooting.

This guide uses JavaScript, npm, Vite, and React function components. It does not require TypeScript, routing, a backend, or a state management library.

## 1. React App Creation

### Introduce React

**Say:** "React is a library for building user interfaces from components. We describe what the interface should look like for the current data, and React updates the page when that data changes. Vite provides our development server and build tools."

**Ask:** "In a task list, what data changes when a user clicks Complete? Which parts of the page might need to change?"

### Create and Run the App

From the repository root, run these commands one at a time:

```bash
npm create vite@latest react-class-demo -- --template react
cd react-class-demo
npm install
npm run dev
```

If the installer asks permission to download `create-vite`, accept it. If it offers to install dependencies or start the server automatically, decline so students can perform the steps above explicitly.

Open the URL printed in the terminal, usually `http://localhost:5173`. If that port is occupied, Vite may choose another one. Leave this terminal running; use a second terminal for other commands.

**Explain these files in the generated app:**

| File            | Responsibility                                            |
| --------------- | --------------------------------------------------------- |
| `package.json`  | Dependencies and commands such as `dev` and `build`       |
| `index.html`    | HTML page containing the root element                     |
| `src/main.jsx`  | Connects React to the root element and imports global CSS |
| `src/App.jsx`   | Main application component                                |
| `src/index.css` | Global styling                                            |
| `src/App.css`   | Starter component styling, when imported by `App.jsx`     |

**Say:** "The browser loads our HTML. The entry module mounts React. Our `App` component describes the interface inside the root element."

### First Change

Replace the contents of `src/App.jsx` with:

```jsx
export default function App() {
  return (
    <main>
      <h1>React Foundations</h1>
      <p>My first React component.</p>
    </main>
  );
}
```

Replace `src/index.css` with this baseline. Keep the `src/main.jsx` import of `./index.css`.

```css
:root {
  font-family: "Trebuchet MS", sans-serif;
  color: #202124;
  background: #f5f6f7;
}

* { box-sizing: border-box; }
body { margin: 0; }
main { max-width: 720px; margin: 48px auto; padding: 24px; }
button, input, select { font: inherit; }
button { cursor: pointer; }
```

The replacement `App.jsx` does not import `App.css`, so the starter component styles no longer apply. The unused starter images and stylesheet can remain for now.

**Checkpoint:** Every student sees their own heading. Change the paragraph and observe the update without restarting the server.

**Troubleshooting:** A missing `npm` command means Node is not installed or the terminal needs reopening. A missing `package.json` usually means the terminal is in the wrong directory. A blank page requires checking the browser console and Vite terminal first.

## 2. React Basics

Use the first component as the anchor. Keep this section conversational and connect each concept to the upcoming examples.

### Components and JSX

**Say:** "A component is a JavaScript function that returns UI. JSX lets us write HTML-like markup inside JavaScript. It is transformed by our tooling; it is not an HTML string."

- Component names begin with a capital letter: `App`, `CourseCard`, `TaskItem`.
- Return one parent element, or use a fragment: `<>...</>`.
- Close every tag, including inputs: `<input />`.
- Use `className` instead of HTML's `class` and `htmlFor` instead of `for`.
- Put JavaScript expressions inside braces: `{courseTitle}`, `{tasks.length}`.
- Use expressions in JSX, not statements such as an `if` declaration.

**Ask:** "What is the difference between `<CourseCard />` and `<courseCard />`?"

Expected answer: React treats a capitalized name as a component; lowercase tags are treated as host elements.

### Props

**Say:** "Props are inputs passed from a parent to a child. A child reads its props; it does not modify them. The same component can display different information when given different props."

**Board example:** `App -> CourseCard(title, description)`.

**Ask:** "If two cards display different course names, do we need two component implementations?"

Expected answer: No. Reuse one component with different props.

### State and Rendering

**Say:** "State is a component's memory. A setter schedules an update, and React calls the component again to calculate the UI for the new state. An ordinary local variable does not trigger that update."

- `useState` provides the current value and a setter.
- Call Hooks at the top level of a component, before any early return. Do not call them in loops, conditions, or event handlers.
- Treat state arrays and objects as immutable. Create new values when updating them.
- When the next value depends on the previous value, use a functional update such as `setCount(previousCount => previousCount + 1)`.
- A setter does not change the value in the currently running handler. That handler sees the state snapshot for its render.

### Events and Controlled Inputs

**Say:** "We pass a function to an event prop so React can call it later. `onClick={handleClick}` passes the handler; `onClick={handleClick()}` calls it while rendering."

For a controlled text input, React state supplies `value`, and `onChange` updates that state. For a controlled checkbox, use `checked` and `onChange`.

### Lists, Keys, and Conditional Rendering

- Use `map` to turn data into components or elements.
- Give each sibling in a rendered list a stable, unique `key`, usually a stored ID.
- Avoid array indexes as keys when items can be inserted, deleted, or reordered.
- Use a ternary to choose between two outputs and `&&` to show something conditionally.
- Compute values such as a completed count from existing state instead of keeping duplicate state that can become inconsistent.

**Quick check:** Ask students to classify a course title passed to a card as props, a changing counter as state, and the number of incomplete tasks as derived data.

## 3. React Example: Course Counter

### Build the Example

**Say:** "We will reuse a card twice. Each card receives course information through props and keeps its own practice-session count in state."

Replace `src/App.jsx` with:

```jsx
import { useState } from 'react';

function CourseCard({ title, description }) {
  const [sessions, setSessions] = useState(0);

  function handlePractice() {
    setSessions(previousSessions => previousSessions + 1);
  }

  return (
    <section>
      <h2>{title}</h2>
      <p>{description}</p>
      <p>Practice sessions: {sessions}</p>
      <button type="button" onClick={handlePractice}>
        Practice
      </button>
      <button type="button" onClick={() => setSessions(0)}>
        Reset
      </button>
      {sessions >= 3 && <p>Practice goal reached!</p>}
    </section>
  );
}

export default function App() {
  const courses = [
    { id: 'react', title: 'React', description: 'Build interfaces with components.' },
    { id: 'javascript', title: 'JavaScript', description: 'Practice functions and arrays.' },
  ];

  return (
    <main>
      <h1>Course Practice</h1>
      {courses.map(course => (
        <CourseCard
          key={course.id}
          title={course.title}
          description={course.description}
        />
      ))}
    </main>
  );
}
```

### Walk Through the Concepts

1. Point to `CourseCard` and identify it as a reusable component.
2. Follow `title` and `description` from the parent into the child's props.
3. Identify the state value, initial value, and setter.
4. Predict what happens before clicking Practice.
5. Click one card and show that the other card's state does not change.
6. Reach three sessions and explain the conditional message.
7. Trace the array through `map` and explain why each card has a key.

**Clarify:** "The key helps React match a component to its data between renders. It is not a normal prop available inside `CourseCard`. Pass an ID separately if the child needs it."

### Student Modification

Give students 5-8 minutes to add a third course and change the practice goal from three sessions to five.

**Checkpoint:** All three cards have independent counters, and Reset only affects the selected card.

**Discussion:** "If we needed a shared total across all cards, which component should own the counts?" Introduce lifting state to the closest common parent, which the task manager will demonstrate.

## 4. Task Manager

### Define the Behavior Before Coding

**Say:** "Our task manager will add a task, mark it complete, delete it, and filter the list. `App` will own the task data, while each `TaskItem` receives data and callbacks."

Write this data shape on the board:

```json
{
  "id": "a-stable-unique-id",
  "title": "Practice React",
  "completed": false
}
```

**Acceptance criteria:**

- Submitting a nonempty title adds exactly one task and clears the input.
- Whitespace-only titles do not create tasks.
- A checkbox toggles completion for only that task.
- Delete removes only the selected task.
- All, Active, and Completed filters display the correct subset.
- The remaining count reflects all tasks, not only the filtered list.
- An empty filtered list shows a message.
- Refreshing resets the app to its sample tasks in this first version.

### Workshop Schedule: 125 Minutes

The behavior discussion above takes the first five minutes. Each stage below includes explanation, live coding, student practice, and a checkpoint; do not spend the entire slot typing. Keep Vite running and inspect the browser after each stage.

| Stage                     | Minutes | Elapsed | Visible result                            |
| ------------------------- | ------- | ------- | ----------------------------------------- |
| Behavior and data shape   | 5       | 0-5     | Agreed acceptance criteria                |
| 4.1 Styled shell and data | 15      | 5-20    | Styled heading, then two task rows        |
| 4.2 Extract a component   | 10      | 20-30   | Same UI, reusable task rows               |
| 4.3 Control the input     | 15      | 30-45   | Input text mirrored below the form        |
| 4.4 Add tasks             | 20      | 45-65   | New tasks appear without a reload         |
| 4.5 Toggle completion     | 20      | 65-85   | Checkboxes change task status             |
| 4.6 Delete tasks          | 10      | 85-95   | Selected rows disappear                   |
| 4.7 Filter and count      | 20      | 95-115  | Filtered rows, count, empty state         |
| 4.8 Verify and review     | 10      | 115-125 | Tested interactions and responsive layout |

**Code convention:** Only the initial shell replaces `src/App.jsx`. After that, write one numbered chunk at a time and preserve the surrounding code. Function snippets belong inside `App`, before `return`, unless explicitly identified as `TaskItem`. JSX fragments go in the location specified by each chunk, not at the top of the file. CSS chunks are appended to `src/index.css` once, as their feature is introduced. Keep its Part 1 baseline and the import in `src/main.jsx`; do not import the Vite starter `App.css`.

**Teaching rhythm:** Type a chunk, save, inspect the browser, and ask students what changed before moving on. Some chunks only prepare data or a function and intentionally leave the screen unchanged. Never ask students to paste the final component to advance a stage. The complete implementation and consolidated CSS remain at the end for reference.

### 4.1 Styled Shell and Sample Data (15 Minutes)

**Time split:** Explain 3 minutes, code 5, student practice 5, checkpoint 2.

**Chunk 1: App shell.** Replace `src/App.jsx` with only this component. Save: the heading should appear immediately.

```jsx
export default function App() {
  return (
    <main>
      <h1>Task Manager</h1>
    </main>
  );
}
```

**Chunk 2: Style the shell and row layout now.** Append to the Part 1 baseline in `src/index.css`. Inspect the heading at desktop and mobile widths; row rules will apply when the rows arrive in Chunk 4.

```css
.task-list { list-style: none; padding: 0; }
.task-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid #d5d8dc;
}

@media (max-width: 480px) {
  main { margin: 16px auto; padding: 16px; }
}
```

**Chunk 3: Sample data.** Inside `App`, before `return`, add this declaration. The screen stays unchanged because the array is not rendered yet; an unused-variable lint warning is temporary until the next chunk.

```jsx
const tasks = [
  { id: 'learn-components', title: 'Learn components', completed: true },
  { id: 'practice-state', title: 'Practice state', completed: false },
];
```

**Chunk 4: Render the array.** Insert this list after the heading, inside `<main>`. Save and inspect the styled rows.

```jsx
<ul className="task-list">
  {tasks.map(task => (
    <li key={task.id} className="task-item">
      <span>{task.title}</span>
      <span>{task.completed ? 'Completed' : 'Active'}</span>
    </li>
  ))}
</ul>
```

**Say:** "We start with plain data. `map` turns each object into a row, and the stored ID identifies that row. We have not added state or interaction yet."

**Predict:** "What will the status say for each sample task?"

**Student practice:** Add a third object with its own ID, observe the new row, then remove it so everyone returns to the same two-task baseline.

**Checkpoint:** The heading has responsive spacing and both rows have separators. Learn components is Completed and Practice state is Active. No controls exist yet.

### 4.2 Extract a Task Component (10 Minutes)

**Time split:** Explain 2 minutes, code 3, student practice 3, checkpoint 2.

**Chunk 1: A small component shell.** Add above `App`, outside it. It is not used yet, so the browser stays unchanged.

```jsx
function TaskItem({ task }) {
  return <li className="task-item">{task.title}</li>;
}
```

**Chunk 2: Connect it.** In the existing `tasks.map`, replace only its `<li>...</li>` with this call. Keep the `<ul>` and `map` around it. Save: titles remain, but the status text is temporarily absent.

```jsx
<TaskItem key={task.id} task={task} />
```

**Chunk 3: Finish the row markup.** Inside `TaskItem`, replace only its `return` statement with:

```jsx
return (
  <li className="task-item">
    <span>{task.title}</span>
    <span>{task.completed ? 'Completed' : 'Active'}</span>
  </li>
);
```

**Say:** "The final screen looks the same, but the responsibility moved. `App` supplies the task object through props; `TaskItem` decides how one row looks. The CSS follows the class names, so extraction preserves the styling."

**Student practice:** Temporarily show the task ID inside `TaskItem`, then remove that display. Explain why `task.id` is available but `key` is not a normal child prop.

**Checkpoint:** The same two rows render with no missing-key warnings. Ask a student to trace the task object from the array to the child.

### 4.3 Control the Task Input (15 Minutes)

**Time split:** Explain 3 minutes, code 5, student practice 5, checkpoint 2.

**Chunk 1: Import the Hook.** Add at the top of the file:

```jsx
import { useState } from 'react';
```

**Chunk 2: Input state.** Inside `App`, immediately after the `tasks` array declaration, add:

```jsx
const [newTitle, setNewTitle] = useState('');
```

**Chunk 3: Form shell.** Insert after `<h1>` and before the list. Save: the label and live-preview paragraph appear. The empty form cannot add tasks yet.

```jsx
<form className="task-form" onSubmit={event => event.preventDefault()}>
  <label htmlFor="new-task">New task</label>
</form>
<p>Input preview: {newTitle}</p>
```

**Chunk 4: Controlled input.** Inside the form, after its label, add this wrapper and input. Save and type: the preview follows your input.

```jsx
<div className="task-entry">
  <input
    id="new-task"
    type="text"
    value={newTitle}
    onChange={event => setNewTitle(event.target.value)}
    maxLength={200}
    required
  />
</div>
```

**Chunk 5: Submit control.** Add after the input, inside `.task-entry`. Save: spaces alone leave the button disabled.

```jsx
<button type="submit" disabled={!newTitle.trim()}>Add task</button>
```

**Chunk 6: Style the new feature.** Append these rules to `src/index.css`. Inspect keyboard focus and resize to 375px now, not at the end of class.

```css
input[type="text"], select, button {
  min-height: 44px;
  padding: 8px 12px;
  border: 1px solid #767676;
  border-radius: 4px;
}
input[type="text"], select { background: #fff; color: #202124; }
button { background: #146c43; color: #fff; }
button:disabled { opacity: 0.55; cursor: not-allowed; }
button:focus-visible, input:focus-visible, select:focus-visible {
  outline: 3px solid #b54708;
  outline-offset: 3px;
}
.task-form { display: grid; gap: 8px; }
.task-entry { display: flex; gap: 8px; }
.task-entry input { flex: 1; min-width: 0; }

@media (max-width: 480px) {
  .task-entry { flex-direction: column; }
}
```

**Say:** "State supplies the input value. Each change updates state and renders both the input and our temporary preview. Submitting is prevented from reloading the page, but adding tasks is not implemented yet."

**Predict:** "What happens if we remove the state update from `onChange`?" Discuss without leaving the class with a broken input.

**Student practice:** Type a title, erase it, and enter only spaces. Observe the preview and the disabled button. Press Enter with a valid title; the list should not change yet.

**Checkpoint:** Typing updates the preview immediately, whitespace disables Add task, and submission does not reload the page.

### 4.4 Add Tasks with an Immutable Update (20 Minutes)

**Time split:** Explain 4 minutes, code 6, student practice 7, checkpoint 3.

**Chunk 1: Make the array state.** Inside `App`, replace the plain `const tasks = [...]` declaration with:

```jsx
const [tasks, setTasks] = useState([
  { id: 'learn-components', title: 'Learn components', completed: true },
  { id: 'practice-state', title: 'Practice state', completed: false },
]);
```

**Chunk 2: A submit handler that only validates.** Keep `newTitle` state. Add this function below the state declarations and before `return`:

```jsx
function handleAddTask(event) {
  event.preventDefault();
  const title = newTitle.trim();

  if (!title) {
    return;
  }
}
```

**Chunk 3: Wire the handler.** Replace only the form's opening tag with the following. Keep the form contents and closing tag. Save and submit: no reload occurs, but there is still no new task.

```jsx
<form className="task-form" onSubmit={handleAddTask}>
```

**Chunk 4: Create one task object.** Inside `handleAddTask`, after the validation `if` block and before the function's closing brace, add:

```jsx
  const newTask = {
    id: crypto.randomUUID(),
    title,
    completed: false,
  };
```

The object is prepared but not stored yet. Keep going to the next chunk to use it; an unused-variable warning here is temporary.

**Chunk 5: Store the new array.** Immediately after `newTask`, still inside the handler, add:

```jsx
  setTasks(previousTasks => [...previousTasks, newTask]);
```

Save and submit a title. A new styled row should appear; the input intentionally still contains the title.

**Chunk 6: Clear the input.** Add after `setTasks`, inside the same handler:

```jsx
  setNewTitle('');
```

Save and submit again: the input now clears. Remove the temporary `Input preview` paragraph from the JSX. No new CSS is necessary; added rows inherit the existing styles.

**Say:** "We create one task at submission time. Spread syntax creates a new array containing the previous tasks plus the new one. The functional updater reads the latest queued state."

`crypto.randomUUID()` is available on localhost and HTTPS in modern browsers. Generate the ID in the handler, not during rendering or inside the state updater.

**Student practice:** Submit `Read React docs` using Enter. Add the same title again and compare the two rows. Add a title with leading and trailing spaces and confirm it is trimmed.

**Checkpoint:** Each submission adds exactly one Active task, clears the input, and leaves existing tasks intact. Refresh once to restore the two sample tasks before the next stage.

### 4.5 Toggle Completion Through a Callback (20 Minutes)

**Time split:** Explain 4 minutes, code 6, student practice 7, checkpoint 3.

**Chunk 1: One new handler.** Add inside `App`, below `handleAddTask`:

```jsx
function handleToggleTask(taskId) {
  setTasks(previousTasks => previousTasks.map(task => (
    task.id === taskId ? { ...task, completed: !task.completed } : task
  )));
}
```

**Chunk 2: Accept the callback.** Change only the `TaskItem` signature; preserve its body:

```jsx
function TaskItem({ task, onToggle }) {
```

**Chunk 3: Pass it from the parent.** Add only this prop to the existing `<TaskItem />` call inside `App`'s `map`, before `/>`:

```jsx
onToggle={handleToggleTask}
```

**Chunk 4: A checkbox instead of status text.** Inside `TaskItem`'s `<li>`, replace the two existing spans with this label and input. Save: checking the input updates state; clicking the title works too.

```jsx
<label className="task-label">
  <input
    type="checkbox"
    checked={task.completed}
    onChange={() => onToggle(task.id)}
  />
  <span>{task.title}</span>
</label>
```

**Chunk 5: Conditional title styling.** Replace only the label's title span with:

```jsx
<span className={task.completed ? 'task-title completed' : 'task-title'}>
  {task.title}
</span>
```

**Chunk 6: Style completion immediately.** Append to `src/index.css`, then toggle a task and inspect the strikethrough:

```css
.task-label { display: flex; align-items: center; gap: 10px; flex: 1; min-width: 0; }
.task-label input { width: 20px; height: 20px; flex-shrink: 0; }
.task-title { overflow-wrap: anywhere; }
.completed { text-decoration: line-through; color: #62666b; }
```

**Say:** "The child does not modify the task prop. It sends an ID to the parent's callback. The parent replaces the matching object and keeps the others unchanged."

**Predict:** "Why is `checked` based on state rather than `defaultChecked`?" Expected answer: The checkbox must follow the current task data after every update.

**Student practice:** Toggle each sample task twice. Add two tasks with the same title and toggle only one. Trace the click through child callback, parent handler, setter, and render.

**Checkpoint:** Each checkbox independently toggles and starts with the correct checked state. Completed titles are struck through immediately, and long titles wrap without pushing the controls offscreen.

### 4.6 Delete One Task (10 Minutes)

**Time split:** Explain 2 minutes, code 3, student practice 3, checkpoint 2.

**Chunk 1: Delete handler.** Add inside `App`, below `handleToggleTask`:

```jsx
function handleDeleteTask(taskId) {
  setTasks(previousTasks => previousTasks.filter(task => task.id !== taskId));
}
```

**Chunk 2: Accept the callback.** Change only the `TaskItem` signature above `App`:

```jsx
function TaskItem({ task, onToggle, onDelete }) {
```

**Chunk 3: Pass the callback before adding its button.** Add only this prop to the existing `<TaskItem />` call in `App`:

```jsx
onDelete={handleDeleteTask}
```

**Chunk 4: Add the control.** Keep `TaskItem`'s existing body. Inside its `<li>`, insert this button after `</label>`:

```jsx
<button
  type="button"
  onClick={() => onDelete(task.id)}
  aria-label={`Delete task: ${task.title}`}
>
  Delete
</button>
```

**Chunk 5: Style the destructive action.** Append to `src/index.css`. Save: Delete gets a different visual treatment without changing the form's Add task button.

```css
.task-item button { background: #fff; color: #a12622; flex-shrink: 0; }
```

**Say:** "`filter` keeps every task except the matching ID. We delete by identity, not by title, so duplicate titles are safe."

**Student practice:** Add two identical titles, delete one, and confirm the other remains. Delete all rows, then add a new task.

**Checkpoint:** Only the selected task disappears; adding still works after deleting everything. A blank list is expected until the next stage introduces an empty message.

### 4.7 Filter Tasks and Derive the Count (20 Minutes)

**Time split:** Explain 4 minutes, code 6, student practice 7, checkpoint 3.

**Chunk 1: Filter state.** Inside `App`, add directly after `newTitle` state:

```jsx
const [filter, setFilter] = useState('all');
```

**Chunk 2: Remaining count.** After all three handlers and before `return`, add:

```jsx
const remainingCount = tasks.filter(task => !task.completed).length;
```

**Chunk 3: Show the count.** After the form and before the existing list, insert:

```jsx
<div className="task-toolbar">
  <p role="status">{remainingCount} remaining</p>
</div>
```

Save: toggling a task now updates the visible count.

**Chunk 4: Choose a filter.** Inside `.task-toolbar`, after the count paragraph, add:

```jsx
<label htmlFor="task-filter">Show</label>
<select
  id="task-filter"
  value={filter}
  onChange={event => setFilter(event.target.value)}
>
  <option value="all">All</option>
  <option value="active">Active</option>
  <option value="completed">Completed</option>
</select>
```

Save: the select changes its value, but the list is not filtered until Chunk 6.

**Chunk 5: Derive the subset.** Before `remainingCount`, outside the handlers and before `return`, add:

```jsx
const visibleTasks = tasks.filter(task => {
  if (filter === 'active') {
    return !task.completed;
  }
  if (filter === 'completed') {
    return task.completed;
  }
  return true;
});
```

**Chunk 6: Render the subset.** In the existing list, change only `tasks.map` to `visibleTasks.map`. Keep its callback and `<TaskItem />` unchanged. Save and test all three filters.

```jsx
visibleTasks.map
```

**Chunk 7: Empty-state condition.** Wrap the existing `<ul>...</ul>` in a ternary, rather than rewriting its rows. The following is a placement sketch, not a pasteable replacement: keep the actual existing list where the bracketed instruction appears.

```text
{visibleTasks.length === 0 ? (
  <p>No tasks in this view.</p>
) : (
  [your existing <ul>...</ul>, unchanged]
)}
```

Type the opening condition before `<ul>` and the closing `)}` after `</ul>`, then save. Do not save between those paired edits: incomplete JSX will produce a temporary compilation error.

**Chunk 8: Toolbar styling.** Append to `src/index.css`. The select inherits the form-control styles already written in Stage 4.3.

```css
.task-toolbar { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
.task-toolbar p { margin-right: auto; }
```

**Say:** "The filter is state because the user chooses it. The visible rows and remaining count are calculations from state. Changing the filter never deletes tasks."

**Student practice:** Refresh to the sample data. Select Active and complete Practice state; it disappears and the empty message appears. Select Completed to find it again. Add a task in Completed view and explain why it is hidden until switching to All or Active.

**Checkpoint:** The initial count is one. Counts update after adding, toggling, and deleting, but do not change just because the filter changes. Hidden tasks return when choosing the appropriate view.

### 4.8 Verify and Review (10 Minutes)

**Time split:** Responsive and keyboard checks 3 minutes, paired interaction testing 5, recap 2.

No new CSS is introduced here. Styling has been built with each feature: shell and rows in 4.1, form and mobile layout in 4.3, completion in 4.5, Delete in 4.6, and toolbar in 4.7. Compare against the consolidated reference only if something is missing; do not append it again and duplicate the rules.

**Paired test:** One student operates the app while the other checks the acceptance criteria. Test adding with Enter, whitespace rejection, duplicate titles, toggling in Active view, deleting, the empty state, and keyboard focus. Narrow the browser to 375px and add a long title to check wrapping.

Run `npm run lint` and `npm run build` from a second terminal in the app folder. Discuss any errors before proceeding. Use the detailed verification table after the reference if a result is unclear.

**Checkpoint:** All actions work, there are no React warnings in the browser console, and both commands pass. Ask students to explain one immutable update without reading the code.

### Complete Implementation

**End-of-workshop reference:** This is the cumulative result of Stages 4.1-4.7. Use it to compare with student code or recover from a misplaced snippet. Replace `src/App.jsx` with it only when a complete reset is needed:

```jsx
import { useState } from 'react';

function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className="task-item">
      <label className="task-label">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
        <span className={task.completed ? 'task-title completed' : 'task-title'}>
          {task.title}
        </span>
      </label>
      <button
        type="button"
        onClick={() => onDelete(task.id)}
        aria-label={`Delete task: ${task.title}`}
      >
        Delete
      </button>
    </li>
  );
}

export default function App() {
  const [tasks, setTasks] = useState([
    { id: 'learn-components', title: 'Learn components', completed: true },
    { id: 'practice-state', title: 'Practice state', completed: false },
  ]);
  const [newTitle, setNewTitle] = useState('');
  const [filter, setFilter] = useState('all');

  function handleAddTask(event) {
    event.preventDefault();
    const title = newTitle.trim();

    if (!title) {
      return;
    }

    const newTask = {
      id: crypto.randomUUID(),
      title,
      completed: false,
    };

    setTasks(previousTasks => [...previousTasks, newTask]);
    setNewTitle('');
  }

  function handleToggleTask(taskId) {
    setTasks(previousTasks => previousTasks.map(task => (
      task.id === taskId ? { ...task, completed: !task.completed } : task
    )));
  }

  function handleDeleteTask(taskId) {
    setTasks(previousTasks => previousTasks.filter(task => task.id !== taskId));
  }

  const visibleTasks = tasks.filter(task => {
    if (filter === 'active') {
      return !task.completed;
    }
    if (filter === 'completed') {
      return task.completed;
    }
    return true;
  });
  const remainingCount = tasks.filter(task => !task.completed).length;

  return (
    <main>
      <h1>Task Manager</h1>
      <form className="task-form" onSubmit={handleAddTask}>
        <label htmlFor="new-task">New task</label>
        <div className="task-entry">
          <input
            id="new-task"
            type="text"
            value={newTitle}
            onChange={event => setNewTitle(event.target.value)}
            maxLength={200}
            required
          />
          <button type="submit" disabled={!newTitle.trim()}>Add task</button>
        </div>
      </form>

      <div className="task-toolbar">
        <p role="status">{remainingCount} remaining</p>
        <label htmlFor="task-filter">Show</label>
        <select
          id="task-filter"
          value={filter}
          onChange={event => setFilter(event.target.value)}
        >
          <option value="all">All</option>
          <option value="active">Active</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      {visibleTasks.length === 0 ? (
        <p>No tasks in this view.</p>
      ) : (
        <ul className="task-list">
          {visibleTasks.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={handleToggleTask}
              onDelete={handleDeleteTask}
            />
          ))}
        </ul>
      )}
    </main>
  );
}
```

`crypto.randomUUID()` works on localhost and HTTPS in modern browsers. Generate IDs when creating tasks, not during rendering. Keep ID generation outside the state updater so the updater remains pure.

**Consolidated task-manager CSS reference:** These rules were already added in chunks throughout the workshop. Keep the Part 1 baseline above them. Compare or replace your task-manager rules with this block if needed; do not append it again after completing the chunks.

```css
input[type="text"], select, button {
  min-height: 44px;
  padding: 8px 12px;
  border: 1px solid #767676;
  border-radius: 4px;
}

input[type="text"], select { background: #fff; color: #202124; }
button { background: #146c43; color: #fff; }
button:disabled { opacity: 0.55; cursor: not-allowed; }
button:focus-visible, input:focus-visible, select:focus-visible {
  outline: 3px solid #b54708;
  outline-offset: 3px;
}

.task-form { display: grid; gap: 8px; }
.task-entry { display: flex; gap: 8px; }
.task-entry input { flex: 1; min-width: 0; }
.task-toolbar { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
.task-toolbar p { margin-right: auto; }
.task-list { list-style: none; padding: 0; }
.task-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid #d5d8dc;
}
.task-label { display: flex; align-items: center; gap: 10px; flex: 1; min-width: 0; }
.task-label input { width: 20px; height: 20px; flex-shrink: 0; }
.task-title { overflow-wrap: anywhere; }
.completed { text-decoration: line-through; color: #62666b; }
.task-item button { background: #fff; color: #a12622; flex-shrink: 0; }

@media (max-width: 480px) {
  main { margin: 16px auto; padding: 16px; }
  .task-entry { flex-direction: column; }
}
```

### Explain the Data Flow

**Say:** "Data flows down through props. The child calls a callback when the user acts. The parent updates state, and React renders the updated list."

Trace one checkbox click:

1. `TaskItem` calls `onToggle(task.id)`.
2. `App` receives the ID in `handleToggleTask`.
3. `map` creates a new array and replaces the matching task with a new object.
4. React renders using the updated state.
5. The checkbox, remaining count, and filtered list reflect the new data.

**Ask:** "Why don't we store `visibleTasks` or `remainingCount` in separate state?"

Expected answer: Both are calculated from existing state, so separate state would create extra synchronization work.

**Ask:** "Why don't we call `tasks.push(newTask)` or assign `task.completed` directly?"

Expected answer: State should be replaced through its setter with new arrays or objects, not mutated in place.

### Verify Together

| Action                                  | Expected result                                             |
| --------------------------------------- | ----------------------------------------------------------- |
| Initial load                            | Two tasks, one remaining                                    |
| Submit `Read React docs`                | Third task appears, input clears, two remaining             |
| Enter spaces only                       | Add task stays disabled; no task is created                 |
| Complete the new task                   | Checkbox is checked, title is struck through, one remaining |
| Select Active                           | Only `Practice state` appears                               |
| Complete it in Active view              | It disappears and the empty message appears; zero remaining |
| Select Completed                        | All three completed tasks appear                            |
| Delete `Read React docs`                | Only that task disappears                                   |
| Select All and add the same title twice | Both tasks exist independently with different IDs           |
| Navigate with Tab and submit with Enter | Form and controls work without a mouse                      |
| Narrow the browser to mobile width      | Input and button stack; long task titles wrap               |
| Refresh                                 | Original two sample tasks return                            |

When adding a task while the Completed filter is selected, it will not appear in that view because new tasks are active. Switch to All or Active to see it.

From a second terminal in `react-class-demo`, run:

```bash
npm run lint
npm run build
```

Explain that linting checks code rules and the production build checks compilation. Neither replaces testing the interactions above. To inspect the production build locally, run `npm run preview` and open its printed URL.

### Common Teaching Pitfalls

- Calling a handler during render instead of passing a function.
- Setting a controlled input's `value` without updating it in `onChange`.
- Forgetting `preventDefault` and causing a form submission to reload the page.
- Mutating state rather than creating a new array or object.
- Generating keys during render or using list indexes for deletable tasks.
- Expecting a state setter to immediately change a value in the current handler.
- Adding an effect for data that can be calculated during rendering.

Vite's starter may wrap the app in `StrictMode`. Development-only extra renders and checks help reveal impure code; they do not mean an event handler should add two tasks. Keep rendering and state updaters pure.

## Wrap-Up and Assignment

**Exit questions:**

1. What is a component?
2. How are props different from state?
3. What causes React to render again in our examples?
4. Why do task updates use `map`, `filter`, and spread syntax?
5. How does a child ask its parent to change data?
6. Why does a list need stable keys?

**Independent assignment:** Add task editing and a Clear completed button. Preserve stable IDs, reject empty edited titles, and ensure filters and counts remain correct after changes.

**Success criteria:** The original acceptance criteria still pass, editing affects only one task, and clearing completed tasks leaves active tasks untouched.

**Optional next lesson:** Persist tasks with `localStorage`. Introduce `useEffect` as synchronization with an external system, use a lazy state initializer to load saved data, validate the stored shape, and handle malformed JSON or unavailable storage. Persistence is intentionally outside today's baseline.

## Instructor References

- React introduction: https://react.dev/learn
- Thinking in React: https://react.dev/learn/thinking-in-react
- State: https://react.dev/learn/state-a-components-memory
- Updating arrays in state: https://react.dev/learn/updating-arrays-in-state
- Vite getting started: https://vite.dev/guide/