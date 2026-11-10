import { useState } from 'react'

import { Button } from '@/components/ui/button'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background p-6 text-foreground">
      <div className="text-center">
        <h1 className="text-3xl font-bold">Teste do shadcn/ui</h1>
        <p className="mt-2 text-muted-foreground">O componente Button está funcionando.</p>
      </div>
      <div className="flex flex-wrap justify-center gap-3 ">
        <Button className="cursor-pointer" onClick={() => setCount((value) => value + 1)}>Clicado {count} vezes</Button>
        <Button className="cursor-pointer" variant="secondary">Secundário</Button>
        <Button className="cursor-pointer" variant="outline">Contorno</Button>
      </div>
    </main>
  )
}

export default App
