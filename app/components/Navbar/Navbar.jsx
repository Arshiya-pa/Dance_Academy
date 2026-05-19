"use client"
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { MdAccountCircle } from "react-icons/md";
import { useAuth } from "@/context/AuthContext";

const Navbar = () => {

    const { user, logout } = useAuth();

    console.log("NAVBAR USER =", user);
   //  console.log("USER =", user);
   //  console.log("Email =", user?.Email);
    const [showEmail, setShowEmail] = useState(false);
   
   return (
          
       <nav className="bg-pink-800 text-white px-6 py-3 shadow-lg">

         <div className="flex items-center justify-between">

            {/* Logo + Title */}
            <div className="flex items-center gap-3">

               <img
                  src="logo.png"
                  alt="logo"
                  className="w-12 h-12 rounded"
               />

               <h1 className="text-2xl font-serif font-bold text-orange-300">
                  Natiya Kala Dance Academy
               </h1>

            </div>

            {/* Menu */}
            <ul className="flex items-center gap-8 text-lg font-medium pr-25">

               <li>
                  <Link href="/" className="hover:text-yellow-300">
                     Home
                  </Link>
               </li>

               <li>
                  <Link href="/about" className="hover:text-yellow-300">
                     About
                  </Link>
               </li>

               <li>
                  <Link href="/gallery" className="hover:text-yellow-300">
                     Gallery
                  </Link>
               </li>

               <li>
                  <Link href="/contact" className="hover:text-yellow-300">
                     Contact
                  </Link>
               </li>

               <li>
                  <Link href="/registrationForm">
                     Registration
                  </Link>
               </li>

                <li>
                  <Link href="/registrationList">
                     Student Records
                  </Link>
               </li>

            </ul>
               <div className="relative">

        {/* Icon */}
       <MdAccountCircle
            size={40}
            className="cursor-pointer"
            onClick={() => setShowEmail(!showEmail)}
          />

          {/* Email Box */}
          {showEmail && (

            <div className="absolute right-0 mt-3 bg-white text-black p-4 rounded-lg shadow-lg w-60 z-50">
             <p className="font-semibold">
                Hi,{user?.Email}
              </p>
            </div>
        )}

      </div>
         
             {/* <p className="text-5xl onClick={() => setShowEmail(!showEmail)}"><MdAccountCircle /></p>   */}
      
            {/* Logout Button */}
            <button onClick = {logout} className="bg-yellow-400 text-black px-5 py-2 rounded-full font-semibold hover:bg-yellow-300">
               Logout 
            </button>
      
         </div>

      </nav>

   );
};

export default Navbar;




