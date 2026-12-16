import { useState } from "react";
import { useContext } from "react"
import { AuthContext } from "../../Context/AuthProvider"

const CreateTask = () => {
   const [userData,setUserData] = useContext( AuthContext )

  const [taskTittle,setTaskTittle] = useState('')
   const [taskDescription,setTaskDescription] = useState('')
    const [taskdate,setTaskdate] = useState('')
     const [assignTo,setAssignTo] = useState('')
      const [category,setCategory] = useState('')
    const SubmitHandler = (e)=>{
       e.preventDefault()
         setTaskTittle('')
         setTaskDescription('')
         setTaskdate('')
         setAssignTo('')
         setCategory('')
         const newTask = {taskTitle:taskTittle,taskDescription,taskDate:taskdate,category,active:false,newTask:true,failed:false,completed:false}
         setUserData(userData.map((elem)=>
           elem.firstName === assignTo
             ? {...elem, tasks:[...elem.tasks,newTask], taskNumber:{...elem.taskNumber, newTask:elem.taskNumber.newTask+1}}
             : elem
         ))
    }
  return (
      <div>
         <form  onSubmit={   (e)=>{
             SubmitHandler(e)
         } }
                  
         className="grid w-full gap-6 p-6 md:grid-cols-2 rounded-3xl border border-white/6 bg-[#111111] shadow-sm shadow-black/40">
          <div className="space-y-4">
            
           <div>
             <h3 className = "mb-2 text-sm font-medium text-zinc-300">Task Title</h3>
            <input value={taskTittle}
                  onChange={ (e)=>{
                     setTaskTittle(e.target.value)
                  }}
             type="text" className="w-full rounded-2xl border border-white/6 bg-[#18181b] placeholder:text-zinc-500 px-4 py-2.5 text-sm text-white [color-scheme:dark] outline-none transition duration-300 focus:border-indigo-400/60 focus:ring-4 focus:ring-indigo-500/15"/>
           </div>
                  <div>
                 <h3 className = "mb-2 text-sm font-medium text-zinc-300">Date</h3>
            <input  value={taskdate}
                  onChange={ (e)=>{
                     setTaskdate(e.target.value)
                  }}
            
            type="date"  className="w-full rounded-2xl border border-white/6 bg-[#18181b] placeholder:text-zinc-500 px-4 py-2.5 text-sm text-white [color-scheme:dark] outline-none transition duration-300 focus:border-indigo-400/60 focus:ring-4 focus:ring-indigo-500/15" />
            </div>
            <div>
                 <h3 className = "mb-2 text-sm font-medium text-zinc-300">Assign to</h3>
            <input  value={assignTo}
                  onChange={ (e)=>{
                     setAssignTo(e.target.value)
                  }}
            
            type="text"   className="w-full rounded-2xl border border-white/6 bg-[#18181b] placeholder:text-zinc-500 px-4 py-2.5 text-sm text-white [color-scheme:dark] outline-none transition duration-300 focus:border-indigo-400/60 focus:ring-4 focus:ring-indigo-500/15" placeholder="Enter Employee  name" />
            </div>
             <div>
                  <h3 className = "mb-2 text-sm font-medium text-zinc-300">Category</h3>
            <input  value={category}
                  onChange={ (e)=>{
                     setCategory(e.target.value)
                  }}
            
            type = "text"  className="w-full rounded-2xl border border-white/6 bg-[#18181b] placeholder:text-zinc-500 px-4 py-2.5 text-sm text-white [color-scheme:dark] outline-none transition duration-300 focus:border-indigo-400/60 focus:ring-4 focus:ring-indigo-500/15" placeholder="Design / Dev/ etc" />
             </div>

          </div>

             <div className = "flex flex-col">
                <h3 className = "mb-2 text-sm font-medium text-zinc-300">Task Description</h3>
            <textarea value={taskDescription} 
               onChange={ (e)=>{
                 
                  
                    setTaskDescription(e.target.value)
                  }}
            
            className="min-h-44 flex-1 w-full rounded-2xl border border-white/6 bg-[#18181b] placeholder:text-zinc-500 px-4 py-2.5 text-sm text-white [color-scheme:dark] outline-none transition duration-300 focus:border-indigo-400/60 focus:ring-4 focus:ring-indigo-500/15"></textarea>
              <button className = "mt-4 w-full rounded-2xl bg-indigo-500 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition duration-250 hover:scale-[1.02] hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Create Task</button>
             </div>
          
          
         </form>
      </div>
  )
}

export default CreateTask
