import { useState, createContext, useEffect } from "react";
import { TodoContext } from "../contexts/TodoContext";

export function TodoProvider({children}) {
    const [todos, setTodos] = useState(() =>{
        const localData = localStorage.getItem("todos");
        return localData ? JSON.parse(localData) : [];
    });

    const [filtro, setFiltro] = useState("todas");

    const todosFiltrados = todos.filter(todo => {
        if (filtro === "todas") return true;
        if (filtro === "concluidas") return todo.concluida;
        if (filtro === "pendentes") return !todo.concluida;
        return true;
    })

//Date.now foi usado para gerar um id aleatório.
function addTodo(text) {
    setTodos([...todos, { id: Date.now(), text, concluida: false}]);
}

function toggleTodo(id) {
    setTodos(todos.map(todo => 
        todo.id === id ? {...todo, concluida: !todo.concluida} : todo
    )
);
console.log('Tarefa alterada.', id);
}

function removeTodo(id) {
    setTodos(todos.filter(todo => todo.id !== id))
}

useEffect(() => {
    localStorage.setItem("todos" ,JSON.stringify(todos));
}, [todos]);

return (
    <TodoContext.Provider value={{ todos, setTodos, filtro, setFiltro, todosFiltrados, addTodo, toggleTodo, removeTodo}}>
        {children}
    </TodoContext.Provider>
)
}