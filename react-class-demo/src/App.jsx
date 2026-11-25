import { useState } from 'react'
import './App.css'


function App() {
  // A list (array) of tasks. Each task is an unique object.
  // STATE: the list of tasks. When it changes, React updates
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Learn React' },
    { id: 2, text: 'Practice Code' },
  ]);

  // STATE: what the user is typing in the box
  const [text, setText] = useState('');

  // ADD: runs when the add button is clicked
  function handleAdd() {
    // stop here if the box is empty
    if (text.trim() === '' ) {
      return;
    }

    const newTask = { id: Date.now(), text: text };
    setTasks([...tasks, newTask]);// copy old task + add new ones
    setText(''); //empty input box 
  }

  return (
    <div>
      <h1>Task Manager</h1>

      <input text="text" placeholder='Write a task...'
      value={text} onChange={(event) => setText(event.target.value)  }/>

      <button onClick={handleAdd}>Add</button>

      <p>You Typed: {text}</p>

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>{task.text}</li>

        ))}
      </ul>
      <hr />
      <CounterDemo />
    </div>
  );
}





function CounterDemo() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <h1>Hello, World!</h1>
        <Counter count={count} handleIncrement={handleIncrement} />
        <Counter count={count} handleIncrement={handleIncrement} />
        <Counter count={count} handleIncrement={handleIncrement} />

      </div>
    </>
  )
  function handleIncrement() {
    setCount(prevCount => prevCount + 1)
  }

}


function Counter(
  {
    count,
    handleIncrement
  }
) {

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={handleIncrement}>Increment</button>
    </div>
  )
}


export default App
