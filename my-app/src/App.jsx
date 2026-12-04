import { useState } from 'react'
import { TodoProvider } from './components/TodoProvider'
import  TodoForm  from './components/TodoForm'
import {TodoContext} from './contexts/TodoContext'

function App() {

  return (
<TodoProvider>
        <header className='cabecalho'>
           <h1>Todo List</h1>
        </header>
        <main>
        <TodoForm></TodoForm>
      </main>
</TodoProvider>
  )
}

export default App
