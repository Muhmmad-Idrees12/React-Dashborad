import { CalendarDays, Tag } from "lucide-react"

const tones = {
  New: "bg-indigo-500/10 text-indigo-300",
  Active: "bg-indigo-500 text-white",
  Completed: "bg-white/6 text-zinc-300",
  Failed: "border border-dashed border-white/20 text-zinc-400",
}

const TaskCard = ({data, status, children}) => (
  <article className="flex flex-col p-6 rounded-3xl border border-white/6 bg-[#111111] shadow-sm shadow-black/40 transition duration-300 duration-250 hover:-translate-y-0.5 hover:border-white/12">
    <div className="flex items-center justify-between gap-2">
      <span className="flex items-center gap-1.5 rounded-full bg-[#18181b] px-3 py-1 text-xs font-medium text-zinc-300"><Tag className="size-3" />{data.category}</span>
      <span className={`rounded-full px-3 py-1 text-xs font-medium ${tones[status]}`}>{status}</span>
    </div>
    <h3 className="mt-6 break-words text-lg font-semibold tracking-tight">{data.taskTitle}</h3>
    <p className="mt-2 mb-6 flex-1 break-words text-sm leading-6 text-zinc-400">{data.taskDescription}</p>
    <p className="flex items-center gap-2 border-t border-white/6 pt-4 text-xs text-zinc-400"><CalendarDays className="size-4" />Due {data.taskDate}</p>
    <div className="mt-4 flex flex-wrap gap-2">{children}</div>
  </article>
)

export default TaskCard
