import { useContext, useEffect, useState } from "react";
import { TodoContext } from "../contexts/TodoContext";
import  TodoItem from "../components/TodoItem";
import { usetodoInput } from "../hooks/usetodoInput";
import TodoFilters from "./TodoFilters";
import "./TodoForm.css";

function TodoForm() {
    const {addTodo, todosFiltrados} = useContext(TodoContext);
    const todo = usetodoInput();

    useEffect(() => {
        console.log("Componente montado.")
    }, [])

    const handleSubmit = (e) => {
        e.preventDefault();

        if(todo.valor.trim === "") return;

        addTodo(todo.valor);
        todo.limpar();

    };

    return (
        <>
        <form onSubmit={handleSubmit}>
            <div className="formulario">
            <input 
            value={todo.valor}
            onChange={todo.onChange}
            placeholder="Nova tarefa"/>
            <button className="botaoSubmit" type="submit">Adicionar</button>
            </div>
        </form>
        <TodoFilters></TodoFilters>
        <div className="itens">
        <ul>
            {todosFiltrados.map(todo => (
                <TodoItem
                key={todo.id}
                id={todo.id}
                text={todo.text}
                concluida={todo.concluida}
                />
            ))}
        </ul>
        </div>
        </>
    );
    
}
export default TodoForm;