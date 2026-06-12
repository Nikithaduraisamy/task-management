import { Taskcontext } from './Noticecontext'
import { useContext,useState } from 'react'
import './TaskForm.css'
function TaskForm(){
    const[temp,setTemp]=useState("")
    const[desc,setDesc]=useState("")
    const {setTask,task}=useContext(Taskcontext)
    const handleAdd=(e)=>{
        e.preventDefault();
        const newTask={id:Date.now(),title:temp,description:desc,completed:false};
        setTask([...task,newTask]);
        setDesc("")
        setTemp("")


    }
    return(
        <div >
            <form className='task-form' onSubmit={handleAdd}>
                <label >Task</label>
                <input type="text" placeholder="enter the task" className='task-input'value={temp} onChange={(e)=>setTemp(e.target.value)}/>
                <label>Description</label>
                <input type="text" placeholder="descripton" className='task-input1'value={desc} onChange={(e)=>setDesc(e.target.value)} />
                <button className='add-btn'>Add task</button>
                </form>
        </div>
    )
}
export default TaskForm