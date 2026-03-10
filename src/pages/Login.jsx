import { useState } from "react"
import { useNavigate } from "react-router-dom"
import api from "../services/api"

function Login(){
    const [username,setUsername]=useState("")
    const [password,setPassword]=useState("")
    const navigate=useNavigate()

    const handleLogin=async(e)=>{
        e.preventDefault();
        try{
            const response=await api.post("/auth/login",{
                username: username,
                password: password
            })
            const token=response.data
            localStorage.setItem("token",token)
            navigate("/tasks")
        }
        catch(error){
            alert("invalid Login")
        }
        
    }
    return(
        <div className="container">
            <h2>Login</h2>
            <form onSubmit={handleLogin}>
                <input type="text" placeholder="username" value={username}
                onChange={(e)=>setUsername(e.target.value)} />
                <br />
                <input type="password" placeholder="Password" value={password}
                onChange={(e)=>setPassword(e.target.value)} />
                <br />
                <button className="login-btn" type="submit">Login</button>
            </form>
            <p>
                Dont have an account?
                <br />
                <button onClick={()=>navigate("/register")}>Register</button>
            </p>
        </div>
    )
}
export default Login