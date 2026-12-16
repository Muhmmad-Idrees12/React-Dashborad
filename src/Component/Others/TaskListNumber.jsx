import { Activity, CircleCheck, CircleX, Sparkles } from "lucide-react"
const TaskListNumber = ({data}) => {
  const cards = [
    ["New tasks", data.taskNumber.newTask, Sparkles],
    ["Active tasks", data.taskNumber.active, Activity],
    ["Completed", data.taskNumber.completed, CircleCheck],
    ["Failed", data.taskNumber.failed, CircleX],
  ]
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {cards.map(([label, value, Icon]) => (
        <div key={label} className="rounded-3xl border border-white/6 bg-[#111111] p-6 shadow-sm transition duration-250 hover:-translate-y-0.5 hover:border-white/12">
          <div className="flex items-center justify-between gap-2">
            <p className="border-l-2 border-indigo-400 pl-2 text-sm text-zinc-400">{label}</p>
            <Icon className="size-4 text-zinc-500" />
          </div>
          <p className="mt-6 text-4xl font-semibold tracking-tight tabular-nums">{value}</p>
        </div>
      ))}
    </div>
  )
}

export default TaskListNumber
