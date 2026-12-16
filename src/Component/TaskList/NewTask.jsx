import TaskCard from "./TaskCard"

const NewTask = ({data}) => {
  return (
    <TaskCard data={data} status="New">
      <button className="flex-1 rounded-2xl bg-indigo-500 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition duration-250 hover:scale-[1.02] hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Accept Task</button>
    </TaskCard>
  )
}

export default NewTask
