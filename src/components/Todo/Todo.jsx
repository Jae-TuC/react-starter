import { useState } from "react"
import Todos from "./Todos"

function Todo() {
    const [todos, setTodos] = useState(["Buy Bread", "Buy Sandine"])
    const [newTodo, setNewTodo] = useState("")

    const handleAddTodo = () => {
        if (newTodo.trim()) {
            setTodos([...todos, newTodo])
            setNewTodo("")
        }
    }

    return (
        <div>
            <h3>Todo App</h3>
            <div>
                <input
                    type="text"
                    name={newTodo}
                    value={newTodo}
                    onChange={(e) => setNewTodo(e.target.value)}
                />
                <button onClick={() => handleAddTodo()}>Add</button>
            </div>
            <Todos todos={todos} />
        </div>
    )
}

export default Todo