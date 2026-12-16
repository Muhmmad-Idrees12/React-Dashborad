import React, { createContext } from 'react'
import { useState} from 'react'
import { useEffect } from 'react'
import { getLocalStorage } from '../Utils/LocalStorage'

 export const AuthContext =  createContext();
const AuthProvider = ({children}) => {
const [userdata , setUserdata] = useState(null)
    useEffect(()=>{
      const {employees} =  getLocalStorage()
      setUserdata(employees)
    }, []) 
   return (
    <div>
        <AuthContext.Provider value ={[userdata,setUserdata]}>

         {children}
        </AuthContext.Provider>
      
    </div>
  )
}

export default AuthProvider
