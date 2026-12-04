import { useContext, memo } from "react";
import { TodoContext } from "../contexts/TodoContext";
import "./TodoItem.css";

function TodoItem({ id, text, concluida }) {

    const {toggleTodo} = useContext(TodoContext);

    return(
        <li><input type="checkbox" 
        checked={concluida} 
        onChange={() => toggleTodo(id)}/> 
        <span className={concluida ? 'concluida' : ''}>{text}</span>
       </li>
    )

}
export default memo(TodoItem);