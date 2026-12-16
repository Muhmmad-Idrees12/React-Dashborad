import TaskCard from "./TaskCard"

const AcceptedTask = ({data}) => {
  console.log(data.taskTitle);
  return (
    <TaskCard data={data} status="Active">
      <button className="flex-1 rounded-2xl bg-indigo-500 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition duration-250 hover:scale-[1.02] hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Mark as Completed</button>
      <button className="flex-1 rounded-2xl border border-white/6 bg-[#18181b] px-4 py-2.5 text-sm font-medium text-zinc-300 transition duration-250 hover:scale-[1.02] hover:text-white">Mark as Failed</button>
    </TaskCard>
  )
}

export default AcceptedTask
