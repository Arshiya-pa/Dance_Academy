
"use client";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";


export default function Login() {

  const { login } = useAuth();

     const [loginData, setLoginData] = useState({
        Email: "",
        Password: ""
     });

      const handleLogin = (e) => {
        e.preventDefault();
        login(
        loginData.Email,
        loginData.Password
    );
       
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex justify-center items-center"
      style={{backgroundImage: "url('/bgImage.jpg')",}}>

        {/* Login Card */}
        <div className="bg-[#f5e1cf] w-[320px] p-8 rounded-2xl shadow-2xl">
          <form onSubmit={handleLogin}>

            {/* Heading */}
            <h1 className="text-4xl font-bold text-center text-[#5b1e2d] mb-8">Login</h1>

            {/* Email */}
            <div className="mb-5">
              <label className="block text-[#5b1e2d] font-semibold mb-2">Email</label>

              <input type="email" className="w-full p-3 rounded-md outline-none border bg-white"
               value={loginData.Email}
                    onChange={(e) => setLoginData({ ...loginData,Email: e.target.value })}/>
            </div>

            {/* Password */}
            <div className="mb-6">
              <label className="block text-[#5b1e2d] font-semibold mb-2">Password</label>

              <input type="password" className="w-full p-3 rounded-md outline-none border bg-white"
                value={loginData.Password} onChange={(e) => setLoginData({...loginData, Password: e.target.value })}/>
            </div>

            {/* Button */}
            <button type ="submit"
             className="w-full bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-full font-bold transition">
             Sign In</button>

            {/* Forgot Password */}
            <p className="text-center text-sm mt-5 underline cursor-pointer text-[#5b1e2d]">
            Forgot Password?</p>

            {/* Signup */}
            <p className="text-center text-sm mt-3 text-[#5b1e2d]">Don't have an account?{" "}
              <Link href="/signUp" className="hover:text-yellow-300">
                Sign Up
              </Link>
            </p>
          </form>
        </div>
    </div>
  );
}
