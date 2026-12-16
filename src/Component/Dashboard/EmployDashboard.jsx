import { Mail } from "lucide-react"
import Header from "../Others/Header"
import TaskListNumber from "../Others/TaskListNumber"
import Talk from "../TaskList/Talk"

const EmployDashboard = (props) => {
  console.log(props.data);

  return (
    <div className="min-h-screen w-full bg-[#09090b] font-sans text-zinc-100">
      <Header changeUser={props.changeUser} data={props.data}/>
      <main className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-8 sm:py-16">
        <section>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">Welcome back, {props.data.firstName} 👋</h1>
          <p className="mt-4 text-base leading-7 text-zinc-400">Here is your task progress for today.</p>
        </section>
        <TaskListNumber data={props.data} />
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_18rem]">
          <section>
            <h2 className="mb-4 text-lg font-semibold tracking-tight">Today’s tasks</h2>
            <Talk data={props.data} />
          </section>
          <aside className="space-y-4">
            <div className="p-6 rounded-3xl border border-white/6 bg-[#111111] shadow-sm shadow-black/40">
              <h2 className="text-lg font-semibold">{props.data.firstName}</h2>
              <p className="mt-1 text-sm text-zinc-400">Employee ID {props.data.id}</p>
              <p className="mt-4 flex items-center gap-2 break-all text-sm text-zinc-300"><Mail className="size-4 shrink-0" />{props.data.email}</p>
            </div>
            <div className="p-6 rounded-3xl border border-white/6 bg-[#111111] shadow-sm shadow-black/40">
              <h2 className="font-semibold">Recent activity</h2>
              <ul className="mt-4 space-y-4">
                {props.data.tasks.slice(-4).reverse().map((task, idx) => (
                  <li key={idx} className="border-l-2 border-white/12 pl-3">
                    <p className="text-sm">{task.taskTitle}</p>
                    <p className="text-xs text-zinc-500">Due {task.taskDate}</p>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </main>
    </div>
  )
}

export default EmployDashboard
