import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)
  return (
    <main className="wrap">
      <h1>Vite React Test App (DEV BRANCH)</h1>
      <p>Branch: <strong>dev</strong></p>
      <button onClick={() => setCount(count + 1)}>Clicked {count} times</button>
    </main>
  )
}
