import './TaskList.css'
import { useContext} from "react"
import { Taskcontext } from "./Noticecontext"
function TaskList(){
    const {task,setTask}=useContext(Taskcontext)
    const deleteTask = (id) => {
        setTask(task.filter((item) => item.id !== id))
    }
    return(
        <div>
           <h2>Tasks Available</h2>
           {task.map((item,index)=>(
            <div key={item.id} className={item.completed?"completed":""}>
            <input type="checkbox"/>
         <h4>{item.id}-{item.title}</h4>
        <h4>Description:{item.description}</h4>
        <button  onClick={()=>deleteTask(item.id)}>Delete</button>
        </div>
           )
        )}
            
        </div>
    )
}
export default TaskList