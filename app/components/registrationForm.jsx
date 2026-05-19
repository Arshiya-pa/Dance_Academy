'use client'
import React, { useState } from 'react'
import axios from 'axios'

const registrationForm = () => {
   
    const [userData,setUserData] = useState({
      FirstName:"",
      LastName:"",
      Email:"",
      Phone:"",
      Age:""
    })

    const OnRegister = async() => {
      try {
        const response = await axios.post('api/registration',userData)
        console.log(response)
      } catch (error) {
         console.log("Registration Error",error.message)
      }
    }

  return (
    <main className="bg-pink-100 min-h-screen flex flex-col justify-center p-4 md:p-8">
   <div className="w-full max-w-lg mx-auto sm:max-w-4xl">
      <div className="mb-12">
        <h1 className='text-center font-bold text-5xl'>Personal Information</h1>
         
      </div>

      <form  className="w-full">
         <div className="grid sm:grid-cols-2 gap-6">
            <div>
               <label className="mb-2 text-slate-900 font-medium text-sm inline-block dark:text-slate-50">First
                  Name</label>
               <input type="text" id="FirstName" name="FirstName" placeholder="John" required
                  className="px-3 py-2.5 text-sm text-slate-900 rounded-md bg-white w-full outline-1 -outline-offset-1
                   outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600
                    dark:text-slate-50 dark:bg-neutral-800 dark:outline-neutral-700" 
                    value={userData.FirstName} onChange={(e) => setUserData({...userData,FirstName:(e.target.value)})} />
              
            </div>

            <div>
               <label  className="mb-2 text-slate-900 font-medium text-sm inline-block dark:text-slate-50">Last
                  Name</label>
               <input type="text" id="LastName" name="LastName" placeholder="Doe" required
                  className="px-3 py-2.5 text-sm text-slate-900 rounded-md bg-white w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600 dark:text-slate-50 dark:bg-neutral-800 dark:outline-neutral-700" 
                 value={userData.LastName} onChange={(e)=> setUserData({...userData,LastName:(e.target.value)})} />
       
            </div>

            <div>
               <label 
                  className="mb-2 text-slate-900 font-medium text-sm inline-block dark:text-slate-50">Email</label>
               <input type="email" id="Email" name="Email   " placeholder="john@readymadeui.com" required
                  className="px-3 py-2.5 text-sm text-slate-900 rounded-md bg-white w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600 dark:text-slate-50 dark:bg-neutral-800 dark:outline-neutral-700"
            value={userData.Email} onChange={(e)=> setUserData({...userData,Email:(e.target.value)})} />
            </div>

            <div>
               <label
                  className="mb-2 text-slate-900 font-medium text-sm inline-block dark:text-slate-50">Mobile Number</label>
               <input type="tel" id="Phone" name="Phone" placeholder="123-456-7890" required
                  className="px-3 py-2.5 text-sm text-slate-900 rounded-md bg-white w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600 dark:text-slate-50 dark:bg-neutral-800 dark:outline-neutral-700" 
                   value={userData.Phone} onChange={(e)=> setUserData({...userData,Phone:(e.target.value)})} />
                 
            </div>

            <div>
               <label 
                  className="mb-2 text-slate-900 font-medium text-sm inline-block dark:text-slate-50">Age</label>
               <input type="number" id="Age" name="Age" placeholder="Enter your Age" required
                  className="px-3 py-2.5 text-sm text-slate-900 rounded-md bg-white w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600 dark:text-slate-50 dark:bg-neutral-800 dark:outline-neutral-700" 

                   value={userData.Age} onChange={(e)=> setUserData({...userData,Age:(e.target.value)})} />
            </div>
           
            
         </div>

         <div className="mt-6">
            <button type="submit"
               className=" py-2 px-3.5 text-sm rounded-md font-semibold cursor-pointer tracking-wide text-white border border-pink-600 bg-pink-900 hover:bg-pink-700 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
               onClick={OnRegister}>
               Register</button>
         </div>
      </form>
   </div>
  </main>
  )
}

export default registrationForm
