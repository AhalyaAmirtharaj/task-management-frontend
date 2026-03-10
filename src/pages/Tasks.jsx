import { useEffect, useState } from "react";
import api from "../services/api";
import "./Tasks.css"

function Tasks(){

    const [tasks,setTasks] = useState([])
    const [title,setTitle] = useState("")
    const [description,setDescription] = useState("")

    const loadTasks = async () => {

        const response = await api.get("/tasks")

        setTasks(response.data)

    }

    useEffect(()=>{

        loadTasks()

    },[])

    const addTask = async (e)=>{

        e.preventDefault()

        await api.post("/tasks",{

            title,
            description

        })

        setTitle("")
        setDescription("")

        loadTasks()

    }

    const deleteTask = async (id)=>{

        await api.delete(`/tasks/${id}`)

        loadTasks()

    }

    // ⭐ Added function for Mark Completed
    const updateStatus = async (task)=>{

        await api.put(`/tasks/${task.id}/complete`)

        loadTasks()

    }

    return(

        <div className="container">

            <h2>Task Dashboard</h2>

            <form onSubmit={addTask}>

                <input
                placeholder="Task Title"
                value={title}
                onChange={(e)=>setTitle(e.target.value)}
                />

                <br/><br/>

                <input
                placeholder="Description"
                value={description}
                onChange={(e)=>setDescription(e.target.value)}
                />

                <br/><br/>

                <button type="submit">Add Task</button>

            </form>

            <hr/>

            <h3>Task List</h3>

        {tasks.map(task =>(

            <div key={task.id}>

                <h4>{task.title}</h4>

                <p>{task.description}</p>

                <p>Status: {task.status}</p>

                <button onClick={()=>updateStatus(task)}>
                    Mark Completed
                </button>

                <button color="red" onClick={()=>deleteTask(task.id)}>
                    Delete
                </button>

                <hr/>

            </div>

        ))}

        </div>

    )

}

export default Tasks