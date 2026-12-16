import { Bell, Layers, LogOut } from "lucide-react";
import { setLocalStorage } from "../../Utils/LocalStorage";
const Header = (props) => {
    
        const logoutUser = ()=>{
         localStorage.setItem("loggedinUser", '')
        // window.location.reload()
       
        props.changeUser('')
           
    }
  const name = props.data?.firstName || "Admin"
  return (
    <header className="sticky top-4 z-10 mx-auto mt-4 max-w-6xl px-4 sm:px-8">
      <div className="flex items-center justify-between gap-4 rounded-3xl border border-white/6 bg-[#111111]/80 py-3 pr-3 pl-5 shadow-sm backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <Layers className="size-5 text-indigo-400" />
          <p className="text-sm font-semibold tracking-tight">Dashboard</p>
        </div>
        <div className="flex items-center gap-4">
          <Bell aria-hidden="true" className="hidden size-4 text-zinc-400 sm:block" />
          <div className="flex items-center gap-2">
            <span className="grid size-8 place-items-center rounded-full border border-white/6 bg-[#18181b] text-xs font-semibold">{name[0]}</span>
            <span className="hidden text-sm text-zinc-300 sm:block">{name}</span>
          </div>
          <button onClick={logoutUser} className="flex items-center gap-2 rounded-2xl border border-white/6 bg-[#18181b] px-4 py-2 text-sm font-medium text-zinc-300 transition duration-250 hover:scale-[1.02] hover:text-white">
            <LogOut className="size-4" />Logout
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
