import { Taskcontext } from './Components/Noticecontext'
import './App.css'
import TaskForm from './Components/TaskForm'
import TaskList from './Components/TaskList'
import { useState } from 'react'
function App() {
  const[task,setTask]=useState([])
  
  return (
    <>
    <Taskcontext.Provider value={{task,setTask}}>
    <TaskForm />
    <TaskList/>
    </Taskcontext.Provider>
    </>
  )
}

export default App
