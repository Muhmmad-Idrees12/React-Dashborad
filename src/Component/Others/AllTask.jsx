import { useContext } from "react"
import { AuthContext } from "../../Context/AuthProvider"


const AllTask = () => {
  const [userData,setUserData] = useContext( AuthContext )
 
  return (
    <div className="max-h-[32rem] w-full overflow-auto rounded-3xl border border-white/6 bg-[#111111] shadow-sm shadow-black/40">
      <div className="sticky top-0 flex min-w-[36rem] justify-between border-b border-white/6 bg-[#18181b] px-6 py-4 text-xs font-medium text-zinc-400">
            <h1 className="w-1/5">Employee Name</h1>
            <h3 className="w-1/5 b">New Task</h3>
              <h3 className="w-1/5">Active Task</h3>

            <h5 className="w-1/5">Completed</h5>
            <h5 className="w-1/5 ">Failed</h5>
             </div>
             <div className=" ">
               { userData.map((elem , idx)=>{
            return <div key={idx} className="flex min-w-[36rem] justify-between border-b border-white/6 px-6 py-4 text-sm tabular-nums transition duration-250 hover:bg-white/3">
            <h1  className="w-1/5 ">{elem.firstName}</h1>
            <h3  className="w-1/5  text-zinc-300">{elem.taskNumber.newTask}</h3>
            <h5  className="w-1/5  text-zinc-300">{elem.taskNumber.active}</h5>
            <h5  className="w-1/5  text-zinc-300">{elem.taskNumber.completed}</h5>
              <h5 className="w-1/5  text-zinc-300">{elem.taskNumber.failed}</h5>
             </div>
        })}
             </div>
    </div>
  )
}

export default AllTask
