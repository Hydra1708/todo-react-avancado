import { use, useContext, memo } from "react"
import { TodoContext } from "../contexts/TodoContext"
import "./TodoFilters.css"
function TodoFilters(){
    const { filtro, setFiltro } = useContext(TodoContext)

    function handleFiltroChange(e) {
        setFiltro(e.target.value);
    }

    return(
        <>
        <div className="filtro"> 
        <label className="labelFiltro" htmlFor="tarefas">Selecione um tipo de tarefa</label>
        <select className="seletorFiltro" name="tarefas" id="tarefas" value={filtro} onChange={handleFiltroChange}>
            <option value="todas">Todas</option>
            <option value="concluidas">Concluidas</option>
            <option value="pendentes">Pendentes</option>
        </select>
        </div>
        </>
    )
}

export default memo(TodoFilters);