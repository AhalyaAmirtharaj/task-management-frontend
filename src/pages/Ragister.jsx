import { useState } from "react"
import { useNavigate } from "react-router-dom";
import api from "../services/api"

function Ragister(){
    const [username,setUsername]=useState("")
    const [password,setPassword]=useState("")
    const [role,setRole]=useState("USER");
    const navigate =useNavigate();
    const handleRegister=async(e)=>{
        e.preventDefault()
        console.log("register clicked")
        try{
            await api.post("/auth/register",{
                username:username,
                password:password,
                role:role
            })
            alert("registeration Successfull")
            navigate("/")
        }
        catch(error){
            alert("Registeration Failed")
        }
    }
    return(
         <div className="container">
            <h2>Register</h2>
            <form onSubmit={handleRegister}>
                <input type="text" placeholder="username" value={username}
                onChange={(e)=>setUsername(e.target.value)} />
                <br />
                <input type="password" placeholder="Password" value={password}
                onChange={(e)=>setPassword(e.target.value)} />
                <br />
                <button type="submit">Register</button>
            </form>
        </div>
    )
}
export default Ragister