import Login from "./pages/Login"
import Ragister from "./pages/Ragister"
import Tasks from "./pages/Tasks"
import {Routes,Route, BrowserRouter} from "react-router-dom"
function App(){
  return(
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Login />}/>
      <Route path="/register" element={<Ragister />}/>
      <Route path="/tasks" element={<Tasks />}/>

    </Routes>
    </BrowserRouter>
  )
}
export default App