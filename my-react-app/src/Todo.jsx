import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./todo.css"
import "./all.css"

function Todo(){
    const navigate = useNavigate();
    const[tasks, setTasks] = useState(()=>{
        const saved = localStorage.getItem("tasks")
        return saved ? JSON.parse(saved) : []
    })

    const [filter, setFilter] = useState("all")

    const [input, setInput] = useState("")

    const visibleTasks = tasks.filter((t) => {
        if (filter === "all") return true
        else if (filter === "active") return !t.done
        else if (filter === "completed") return t.done
        return true
    })

    useEffect(()=>{
        localStorage.setItem("tasks", JSON.stringify(tasks))
    }, [tasks])

    const addTask = (e) => {
        e.preventDefault()

        const text = input.trim()
        if (!text) return

        const newTask = {
            id: crypto.randomUUID(),
            text: text,
            done: false,
        }

        setTasks([...tasks, newTask])
        setInput("")
    }

    const toggleTask = (id) => {
        setTasks(tasks.map((t)=> (t.id === id ? { ...t, done: !t.done} : t)))
    }

    const deleteTask = (id) => {
        setTasks(tasks.filter((t) => t.id !== id))
    }

    return (
        <div className="todo-app">
            <title>To Do List</title>
            <h1>To-Do List</h1>

            <div style={{ display: 'flex', gap: '16px', marginBottom: '40px', flexWrap: 'wrap', justifyContent: 'center' }}>
                <button className="btn-primary" onClick={() => navigate("/")}>
                    Back to First Page
                </button>
                <button className="btn-primary" onClick={() => navigate("/ThirdPage")}>
                    Go to third page
                </button>
            </div>

            {/* Add task form */}
            <form onSubmit={addTask} className="todo-form">
                <input
                    className="todo-input"
                    type="text"
                    placeholder="What needs to be done?"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                />
                <button type="submit" className="todo-add-btn">
                    Add
                </button>
            </form>

            <div className="todo-filters">
                <button
                    className={filter === "all" ? "active" : ""}
                    onClick={() => setFilter("all")}
                >
                    All
                </button>
                <button
                    className={filter === "active" ? "active" : ""}
                    onClick={() => setFilter("active")}
                >
                    Active
                </button>
                <button
                    className={filter === "completed" ? "active" : ""}
                    onClick={() => setFilter("completed")}
                >
                    Completed
                </button>
            </div>

            {/* Empty state */}
            {tasks.length === 0 ? (<p className="todo-empty">No tasks yet. Add one above!</p>) : visibleTasks.length === 0 ? (<p className="todo-empty">No {filter} tasks.</p>) : 
            (<ul className="todo-list">
                        <ul className="todo-list">
                            {visibleTasks.map((task) => (
                                <li key={task.id} className={`todo-item ${task.done ? "done" : ""}`}>
                                    <label className="todo-label">
                                        <input type="checkbox" checked={task.done} onChange={() => toggleTask (task.id)} />
                                        <span className="todo-text">{task.text}</span>
                                    </label>
                                    <button className="todo-delete-btn" onClick={() => deleteTask(task.id)}>✕</button>
                                </li>
                            ))}
                        </ul>
                </ul>
            )}   

            {/* Optional counter (Phase 3) */}
            {tasks.length > 0 && (
                <p className="todo-count">
                    {tasks.filter((t) => t.done).length} of {tasks.length} done
                </p>
            )}
        </div>
    );

}

export default Todo