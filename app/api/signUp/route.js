import { connectionDb } from "@/dbConfig/dbConfig";
import Register from "@/models/dbSignUpModel";
import { NextResponse } from "next/server";
import bcryptjs from 'bcryptjs';   

export async function POST(request){
    try {
         await connectionDb()
         const{FullName,Designation,Email,Password} = await request.json()
         const registerUser = await Register.findOne({Email})
         
         if(registerUser){
            return NextResponse.json({
                message: "This Email is already exist"
            })
         }
          const salt = await bcryptjs.genSalt(10)
          const hashedPassword = await bcryptjs.hash(Password,salt)
          const newRegister = new Register({
            FullName,
            Designation,
            Email,
            Password : hashedPassword})
            await newRegister.save()
            return NextResponse.json({message:"Registration completed"},{status:201})    
        
         } catch (error) {
         return NextResponse.json(
            {error:error.message},
            {status:500}
         )
    }
}