import { useState } from 'react'
import './App.css'

function App() {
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
