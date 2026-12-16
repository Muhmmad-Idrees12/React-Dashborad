
import Login from './Component/Auth/Login'
import AdminDashboard from './Component/Dashboard/AdminDashboard'
import EmployDashboard from './Component/Dashboard/EmployDashboard'
import { useEffect } from "react";
import { useState } from "react";
import { setLocalStorage } from "./Utils/LocalStorage";
import { getLocalStorage } from "./Utils/LocalStorage";
import { AuthContext } from './Context/AuthProvider';
import { useContext } from "react";


const App = () => {

    const [user, setUser] = useState(null)
    const [loggedinUserdata,setLoggedinUserdata] = useState(null)
    const [userData,setUserData]= useContext(AuthContext)
          console.log(userData)
          useEffect(()=>{
             const loggedinUser = localStorage.getItem('loggedinUser')
               if(loggedinUser){
                 const  userdata = JSON.parse(loggedinUser)
                  setUser(userdata.role)
                  setLoggedinUserdata(userdata.data)
                 
                 
               }
             
          },[])



        useEffect(()=>{
      setLocalStorage()
      getLocalStorage()

  },[])

   const handleUser = (email,password)=>{
      if (email === "admin@example.com"   && password === "123") {
          setUser("admin")
          localStorage.setItem("loggedinUser",JSON.stringify({role:"admin"}))
      } else if(userData){
               const employee = userData.find((e)=> e.email === email && e.password === password)
               if(employee){
                 setUser("employee")
                setLoggedinUserdata(employee)
                  localStorage.setItem("loggedinUser",JSON.stringify({role:"employee",data:employee}))
               }
             
             
      }
      else{
          alert("login faild")
      }
   
     
   }
  return (
    <>
   
      {!user ? <Login  handleLogin = { handleUser} />: '' }
      {user === 'admin' ? <AdminDashboard changeUser={setUser} /> : ( user == 'employee' ? <EmployDashboard data={loggedinUserdata} changeUser={setUser}  /> : null)}
   
  </>
  )
}

export default App
