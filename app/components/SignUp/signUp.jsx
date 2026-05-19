"use client";
import React, { useState } from 'react'
import { useRouter } from 'next/navigation';
import axios from 'axios';
import toast, { Toaster } from "react-hot-toast"; //npm install react-hot-toast

const signUp = () => {
      const router = new useRouter()

      const [registerData,setRegisterData] = useState({
        FullName:"",
        Designation:"",
        Email:"",
        Password:""
      })

          const onSignUp = async(e) => {
            e.preventDefault();
            try {
              const response = await axios.post('api/signUp',registerData)
               toast.success("Signup Completed...")
              console.log("Signup Completed")
              router.push("/login")

             } catch (error) {
              toast.error("SignUp Incomplete")
               console.log("Registration Error",error.message)
            }
          }

  return (
    <div
      className="min-h-screen bg-cover bg-center flex justify-center items-center"
      style={{
          backgroundImage: "url('/bgImage.jpg')",
      }}
    >
      {/* Signup Card */}
      <div className="bg-[#f5e1cf] w-[320px] p-8 rounded-2xl shadow-2xl">

        {/* Heading */}
        <h1 className="text-4xl font-bold text-center text-[#5b1e2d] mb-8">
          Register
        </h1>
      
          {/* FullName */}
          <div className="mb-5">
          <label className="block text-[#5b1e2d] font-semibold mb-2">
            FullName
          </label>

          <input
            type="text"
            className="w-full p-3 rounded-md outline-none border bg-white"
             value={registerData.FullName} onChange={(e) => setRegisterData({...registerData,FullName:(e.target.value)})}
          />
        </div>

        {/* Designation Dropdown */}
        <div className="mb-5">
             <label className="block text-[#5b1e2d] font-semibold mb-2">
               Designation </label>

          
          <select
              value={registerData.Designation} onChange={(e) => setRegisterData({...registerData,Designation:(e.target.value)})}
                className="w-full p-3 rounded-md outline-none border bg-white">
              <option value="">Select Designation</option>
              <option value="admin"> Admin</option>
              <option value="teacher">Teacher</option>
          </select>   
       </div>

        {/* Email */}
        <div className="mb-5">
          <label className="block text-[#5b1e2d] font-semibold mb-2">
            Email
          </label>

          <input
            type="email"
            className="w-full p-3 rounded-md outline-none border bg-white"
            value={registerData.Email} onChange={(e) => setRegisterData({...registerData,Email:(e.target.value)})}/>
        </div>

        {/* Password */}
        <div className="mb-6">
          <label className="block text-[#5b1e2d] font-semibold mb-2">
            Password
          </label>

          <input
            type="password"
            className="w-full p-3 rounded-md outline-none border bg-white"
          value={registerData.Password} onChange={(e) => setRegisterData({...registerData,Password:(e.target.value)})}/>
        </div>

        {/* Button */}
         <button className="w-full bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-full font-bold transition"  
          onClick={onSignUp}>
          Create
         </button>


         <p className="text-center text-sm mt-3 text-[#5b1e2d]">
          Do have an account?{" "}
          <span className="underline cursor-pointer font-semibold">
           Login
          </span>
        </p>

      </div>
    </div>
  );
}
  

export default signUp
