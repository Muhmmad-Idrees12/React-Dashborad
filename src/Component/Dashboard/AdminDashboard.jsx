import AllTask from "../Others/AllTask"
import CreateTask from "../Others/CreateTask"
import Header from "../Others/Header"


const AdminDashboard = (props) => {
  return (
    <div className="min-h-screen w-full bg-[#09090b] font-sans text-zinc-100">
      <Header changeUser={props.changeUser}/>
      <main className="mx-auto max-w-6xl space-y-8 px-4 py-12 sm:px-8">
      <CreateTask/>
      <AllTask/>
      </main>
   
    </div>
  )
}

export default AdminDashboard
