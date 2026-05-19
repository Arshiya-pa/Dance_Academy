"use client"
import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { useSearchParams,useRouter} from 'next/navigation'


const page = () => {

   const router = useRouter()
   //Get the data from the URL.It is used to read those values.
    //stores all URL parameters inside searchParams.
     const searchParams = useSearchParams();   //“Take all URL data”.

     const [formData, setFormData] = useState({
       _id: searchParams.get("_id") || "",        //“Take only the id value”.
        FirstName: searchParams.get("FirstName") || "",   //“Take only the Firstname value”.
        LastName: searchParams.get("LastName") || "",
        Phone: searchParams.get("Phone") || "",
        Email: searchParams.get("Email") || "",
        Age: searchParams.get("Age") || ""
       });
      

   //This function is used to update form input values dynamically in React.
   //    const handleChange = (e) => {      //When user types in an input box, react sends the event object.
   //          setFormData({
   //          ...formData,                       //keeps old values.
   //          [e.target.name]: e.target.value    //updates only the changed input.
   //       });
   //    };

        // Update User
           const updateUser = async (e) => {
            e.preventDefault();
            try { 
               const response = await axios.put(`/api/registration/${formData._id}`,formData);  
               router.push("/registrationList")
               console.log(response.data);
               
              
            } catch (error) {
            console.log("Registration Error",error.message)
         }
       }

  return (
   <div>
       <main className="min-h-screen  bg-[#fdf7f7] flex flex-col justify-center p-4 md:p-8">
       <div className="w-full max-w-lg mx-auto sm:max-w-4xl">
        <div className="mb-12">
        <h1 className='text-center font-bold text-5xl'>Update Information</h1>
        </div>

        <form  className="w-full">
         <div className="grid sm:grid-cols-2 gap-6">
            <div>
               <label className="mb-2 text-slate-900 font-medium text-sm inline-block dark:text-slate-50">First
                  Name</label>
               <input type="text" id="FirstName" name="FirstName"  
                  className="px-3 py-2.5 text-sm text-slate-900 rounded-md bg-white w-full outline-1 -outline-offset-1
                   outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600
                    dark:text-slate-50 dark:bg-neutral-800 dark:outline-neutral-700" 
                    value={formData.FirstName} onChange={(e) => setFormData({...formData,FirstName:(e.target.value)})}/>
            </div>

            <div>
               <label  className="mb-2 text-slate-900 font-medium text-sm inline-block dark:text-slate-50">Last
                  Name</label>
               <input type="text" id="LastName" name="LastName" 
                  className="px-3 py-2.5 text-sm text-slate-900 rounded-md bg-white w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600 dark:text-slate-50 dark:bg-neutral-800 dark:outline-neutral-700" 
                  value={formData.LastName} onChange={(e) => setFormData({...formData,LastName:(e.target.value)})}/>
       
            </div>

            <div>
               <label 
                  className="mb-2 text-slate-900 font-medium text-sm inline-block dark:text-slate-50">Email</label>
               <input type="email" id="Email" name="Email"  
                  className="px-3 py-2.5 text-sm text-slate-900 rounded-md bg-white w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600 dark:text-slate-50 dark:bg-neutral-800 dark:outline-neutral-700"
               value={formData.Email} onChange={(e) => setFormData({...formData,Email:(e.target.value)})}/>
            </div>

            <div>
               <label
                  className="mb-2 text-slate-900 font-medium text-sm inline-block dark:text-slate-50">Mobile Number</label>
               <input type="tel" id="Phone" name="Phone"  
                  className="px-3 py-2.5 text-sm text-slate-900 rounded-md bg-white w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600 dark:text-slate-50 dark:bg-neutral-800 dark:outline-neutral-700" 
                  value={formData.Phone} onChange={(e) => setFormData({...formData,Phone:(e.target.value)})}/>
            </div> 

            <div>
               <label
                  className="mb-2 text-slate-900 font-medium text-sm inline-block dark:text-slate-50">Age</label>
               <input type="Number" id="Age" name="Age"  
                  className="px-3 py-2.5 text-sm text-slate-900 rounded-md bg-white w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-2 focus:-outline-offset-2 focus:outline-blue-600 dark:text-slate-50 dark:bg-neutral-800 dark:outline-neutral-700" 
                  value={formData.Age} onChange={(e) => setFormData({...formData,Age:(e.target.value)})}/>
            </div> 
         </div>

         <div className="mt-6">
            <button onClick={updateUser} type="submit"
               className=" py-2 px-3.5 text-sm rounded-md font-semibold cursor-pointer tracking-wide text-white border border-blue-600 bg-blue-600 hover:bg-blue-700 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >Update</button>
         </div>
      </form>
   </div>
  </main>
</div>
  )
}
export default page
