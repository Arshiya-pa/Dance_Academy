import { connectionDb } from "@/dbConfig/dbConfig";
import User from '@/models/dbModels';
import { NextResponse } from "next/server";
import bcryptjs from 'bcryptjs';    //npm i bcryptjs

export async function POST(request){
    try {
         await connectionDb()
         const{FirstName,LastName,Email,Phone,Age} = await request.json()
         const regUser = await User.findOne({Email})
         if(regUser){
            return NextResponse.json({
                message: "This Email is already exist"
            })
         }
        //  const salt = await bcryptjs.genSalt(10)
        //  const hashedPassword = await bcryptjs.hash(Password,salt)
          const newUser = new User({
            FirstName,
            LastName,
            Email,
            Phone,
             Age})
            await newUser.save()
            return NextResponse.json({message:"Registration completed"},{status:201})    
        
    } catch (error) {
         return NextResponse.json(
            {error:error.message},
            {status:500}
         )
    }
}
export async function GET() {
    try {
         await connectionDb();
         const data = await User.find();
         //console.log("User Details", data);
         return Response.json(data);
         
         } catch (error) {
         return Response.json(
            { message: error.message },
            { status: 500 }
        );
    }
}


