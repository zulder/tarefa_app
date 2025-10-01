import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Header } from './components/ui/header'
import { TarefaForm } from './components/TarefaForm'

function App() {
  const [count, setCount] = useState(0)

  return (
   <div>
    <Header />

    <main>
      <TarefaForm/>
    </main>
   </div>
  )
}

export default App
