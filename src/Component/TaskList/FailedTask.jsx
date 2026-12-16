import TaskCard from "./TaskCard"

const FailedTask = ({data}) => {
  return (
    <TaskCard data={data} status="Failed">
      <button className="flex-1 rounded-2xl border border-white/6 bg-[#18181b] px-4 py-2.5 text-sm font-medium text-zinc-300 transition duration-250 hover:scale-[1.02] hover:text-white">Task Failed</button>
    </TaskCard>
  )
}

export default FailedTask
