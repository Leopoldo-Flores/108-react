# Task Manager Class: From Finished App to React Code

## Class Overview

**Focus:** The entire class is about the task manager. Begin with the working `task-manager-lab` to show what the application does and how its React pieces communicate. After students understand the finished result, build the simpler task manager in stages.

**Duration:** Approximately 3 hours (180 minutes), including a short break.

**Prerequisites:** Students should already recognize JSX, components, props, `useState`, event handlers, and `map`.

**Outcome:** Students can explain the task manager's data flow and build an app that adds, completes, deletes, and filters tasks.

| Section | Time | Result |
| --- | ---: | --- |
| 1. Present the working lab | 35 min | Students see the full behavior and architecture |
| 2. Plan the student app | 5 min | Shared data shape and acceptance criteria |
| Break | 10 min | |
| 3. Build the task manager | 120 min | Working task manager built in stages |
| 4. Verify and wrap up | 10 min | Tested app and concept recap |

## Before Class

From the repository root, install dependencies if needed and start the teaching lab:

```bash
npm --prefix react-class-demo install
npm --prefix react-class-demo run dev -- --port 5175
```

Open:

```text
http://localhost:5175/task-manager-lab.html
```

Also confirm that the student app opens at:

```text
http://localhost:5175/
```

The two pages have different purposes:

- `task-manager-lab.html` is the finished interactive presentation.
- `src/App.jsx` is where the class builds the student version.
- Do not replace the teaching lab while live coding the student version.

Keep the browser console and terminal visible when troubleshooting.

## 1. Present the Working Task Manager Lab (35 Minutes)

### 1.1 Finished App: Use It Before Explaining It (8 Minutes)

Open the **Finished app** view.

**Say:** "Before reading code, we need to understand the product. React exists to keep this screen synchronized with changing data."

Demonstrate these actions in order:

1. Add `Review React props` with the button.
2. Add another task by pressing Enter.
3. Check one task as completed.
4. Switch among All, Active, and Completed.
5. Delete one task.
6. Select a filter with no matching tasks to show the empty state.
7. Click **Reset example**.

**Ask:**

- What information changed after each action?
- Which part of the interface repeats?
- Which values should the application remember?
- Which values can be calculated from other data?

Expected observations:

- The task array, input text, and selected filter are state.
- Each task row repeats the same structure.
- The remaining count and visible list are derived values.
- Refreshing or resetting restores the sample data because there is no database or local storage.

### 1.2 Components: Find the Boundaries (8 Minutes)

Open the **Components** view. Select the green `App` boundary, then inspect two different task rows.

**Say:** "A component is a reusable description of part of the interface. One component definition can create many component instances."

Draw this tree:

```text
App
├── TaskItem
├── TaskItem
└── TaskItem
```

Emphasize:

- `App` owns the complete task-manager workflow.
- `TaskItem` describes one repeated row.
- Every visible task creates one `TaskItem` instance.
- HTML elements such as `form`, `input`, `select`, and `button` are not custom React components.
- A new component is useful when a UI unit repeats or has a clear responsibility; every element does not need its own component.

**Ask:** "If we add a fourth task, do we write another `TaskItem` function?"

Expected answer: No. React renders another instance from the same definition.

### 1.3 Props: Follow Data Down (8 Minutes)

Open the **Props** view and select different rows.

**Say:** "The parent owns the data. Each child receives the values and callbacks it needs through props."

Trace this call:

```jsx
<TaskItem
  key={task.id}
  task={task}
  onToggle={handleToggleTask}
  onDelete={handleDeleteTask}
/>
```

Identify the props:

- `task` is an object with `id`, `title`, and `completed`.
- `onToggle` is a function the child can call to request a change.
- `onDelete` is a function the child can call to request removal.
- `key` helps React match list items, but it is not a normal prop available inside `TaskItem`.

**Ask:** "Why does the child receive callbacks instead of changing the task object directly?"

Expected answer: State belongs to `App`; props are read-only inputs to `TaskItem`.

### 1.4 State and Events: Follow a Change (8 Minutes)

Open **State & events**. Toggle a task, add one, and delete one. After each action, read the event trace with the class.

Use this sequence:

```text
User action
  -> TaskItem calls a callback
  -> App runs a handler
  -> the state setter creates new state
  -> React renders again
  -> the DOM reflects the new data
```

Point out the three task-manager state values:

```jsx
const [tasks, setTasks] = useState(sampleTasks);
const [newTitle, setNewTitle] = useState('');
const [filter, setFilter] = useState('all');
```

Contrast them with derived data:

```jsx
const remainingCount = tasks.filter(task => !task.completed).length;
const visibleTasks = tasks.filter(/* use the selected filter */);
```

**Say:** "We store the smallest necessary state and calculate everything else. This prevents two state values from disagreeing."

### 1.5 Presentation Checkpoint (3 Minutes)

Ask students to explain the complete toggle flow without looking at the inspector.

A complete answer should include:

1. The checkbox calls the child's `onToggle` prop with a task ID.
2. The callback runs `App`'s handler.
3. `map` creates a new array and replaces only the matching task object.
4. `setTasks` queues the state update.
5. React renders updated props, count, filters, and row styling.

## 2. Plan the Student App (5 Minutes)

**Say:** "The lab showed the destination. We will now rebuild its core task manager one behavior at a time in `src/App.jsx`."

Write the task shape on the board:

```js
{
  id: 'a-stable-unique-id',
  title: 'Practice React',
  completed: false,
}
```

Agree on these acceptance criteria before coding:

- A nonempty title adds exactly one task and clears the input.
- A whitespace-only title does not create a task.
- A checkbox toggles only its task.
- Delete removes only the selected task.
- All, Active, and Completed show the correct tasks.
- The remaining count uses every task, not only the visible subset.
- An empty filtered view displays a message.
- Refreshing restores the sample tasks in this version.

## 3. Build the Task Manager (120 Minutes)

Use the detailed code chunks in Section 4 of [CLASS_GUIDE.md](CLASS_GUIDE.md). Begin at **4.1 Styled Shell and Sample Data** and finish at **4.7 Filter Tasks and Derive the Count**. Keep the rhythm consistent: explain, predict, code one small change, inspect the browser, and let students practice.

| Stage | Time | Main idea | Browser checkpoint |
| --- | ---: | --- | --- |
| 3.1 Shell and sample data | 15 min | JSX, arrays, `map`, and keys | Two sample rows render |
| 3.2 Extract `TaskItem` | 10 min | Component definition and instances | Same UI through a reusable child |
| 3.3 Control the input | 15 min | Input state and `onChange` | Typing is reflected immediately |
| 3.4 Add tasks | 20 min | Form events and immutable spread | A task appears and the input clears |
| 3.5 Toggle completion | 20 min | Callback props and immutable `map` | One checkbox updates one task |
| 3.6 Delete tasks | 10 min | Identity and immutable `filter` | Only the selected row disappears |
| 3.7 Filter and count | 20 min | State versus derived data | Filters, count, and empty state work |
| 3.8 Student recovery time | 10 min | Compare behavior and resolve errors | Everyone reaches the same baseline |

### Teaching Questions During the Build

Use these questions at the moment each feature appears:

- **Lists:** "Why is `task.id` a better key than the array index?"
- **Controlled input:** "What makes React the source of truth for this input?"
- **Add:** "Why do we trim before creating the task?"
- **Spread:** "Which values are old and which value is new in this array?"
- **Toggle:** "Why do we return the unchanged object for every other task?"
- **Delete:** "Why do we delete by ID instead of title?"
- **Filter:** "Does changing the visible list modify the task array?"
- **Count:** "Why is `remainingCount` not another state variable?"

### Data-Flow Reference

Return to this model whenever students lose track of ownership:

```text
App state
  -> derives visibleTasks and remainingCount
  -> renders TaskItem with task and callback props
  -> TaskItem reports an event with the task ID
  -> App creates a new tasks array
  -> React renders again
```

## 4. Verify and Wrap Up (10 Minutes)

### Paired Behavior Test (5 Minutes)

One student operates the app while the other checks the result:

1. Add a task with the button.
2. Add a task by pressing Enter.
3. Try a whitespace-only title.
4. Add two tasks with the same title; toggle and delete only one.
5. Complete a task while viewing Active and find it again in Completed.
6. Confirm the count does not change when only the filter changes.
7. Produce the empty-state message.
8. Test keyboard focus and a 375px-wide viewport.

### Code Checks (2 Minutes)

From the app folder, run:

```bash
npm run lint
npm run build
```

### Exit Questions (3 Minutes)

Ask each student to answer one:

- What does `App` own?
- What does `TaskItem` receive?
- How does a child request a state change?
- Why do `map`, `filter`, and spread fit React state updates?
- Which task-manager values are state, and which are derived?

## Assignment

Choose one extension without changing the existing requirements:

- Add a **Clear completed** button.
- Add an editable task title.
- Store tasks in `localStorage` so refresh no longer resets them.
- Add a priority property and a priority filter.

Require students to identify any new state, explain which component owns it, and preserve immutable updates.

## Instructor Notes

- Start from behavior, then reveal architecture, then write code. The order is intentional.
- Use **Reset example** between presentation sections so every explanation begins from known data.
- The lab contains teaching-only state for selected boundaries and views. That state is not part of the student task manager.
- Avoid pasting the complete solution during the workshop. Advance through one visible behavior at a time.
- If the class falls behind, finish adding, toggling, and deleting first. Demonstrate filtering, then assign it as the first extension.