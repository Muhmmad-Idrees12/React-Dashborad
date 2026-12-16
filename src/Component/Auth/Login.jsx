import { useState } from "react";


const Login = ({handleLogin}) => {
   
    
       const [email, setEmail] = useState('')
        const [password,setPassword] = useState('')
     const SubmitHandler = (e)=>{
       e.preventDefault();
       handleLogin(email,password)
        setEmail("")
        setPassword("")
        

     }
  return (
    <div className="min-h-screen w-full bg-[#09090b] font-sans text-zinc-100 flex items-center justify-center p-4">
       <div className="w-full max-w-sm p-8 sm:p-10 rounded-3xl border border-white/6 bg-[#111111] shadow-sm shadow-black/40">
            <h1 className="mb-2 text-3xl font-semibold tracking-tight">Welcome back</h1>
<p className="mb-8 text-sm text-zinc-400">Sign in to your workspace.</p>
            <form 
              onSubmit={(e)=>{
                SubmitHandler(e)
              }}
            className="flex flex-col gap-4">
                <input className="w-full rounded-2xl border border-white/6 bg-[#18181b] placeholder:text-zinc-500 px-4 py-2.5 text-sm text-white [color-scheme:dark] outline-none transition duration-300 focus:border-indigo-400/60 focus:ring-4 focus:ring-indigo-500/15" type="email" placeholder="enter your Email"
                onChange={(e)=>{
                      setEmail(e.target.value)
                }}
                />
                <input className="w-full rounded-2xl border border-white/6 bg-[#18181b] placeholder:text-zinc-500 px-4 py-2.5 text-sm text-white [color-scheme:dark] outline-none transition duration-300 focus:border-indigo-400/60 focus:ring-4 focus:ring-indigo-500/15"  type="password" placeholder="enter your password"
                 onChange={(e)=>{
                    setPassword(e.target.value)
                 }}
                />
                <button className="mt-2 rounded-2xl bg-indigo-500 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition duration-250 hover:scale-[1.02] hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" >Login</button>
            </form>
       </div>
    </div>
  )
}

export default Login
