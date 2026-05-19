import { connectionDb } from "@/dbConfig/dbConfig";
import Register from "@/models/dbSignUpModel";
import { NextResponse } from "next/server";
import bcryptjs from 'bcryptjs';  

export async function GET(request) {
    try {
         await connectionDb();
         const { searchParams } = new URL(request.url);
         const Email = searchParams.get("Email");
         const Password = searchParams.get("Password");

         const userData = await Register.findOne({ Email });

          if (!userData) {
          return NextResponse.json(
            { success: false, message: "User not found" },
            { status: 401 }
            );
          }

         //password comparison from mongodb hashed password
          const isMatch = bcryptjs.compare(
           Password,
           userData.Password
          );
    
          if (!isMatch) {
            return NextResponse.json(
             { success: false, message: "Invalid Password" },
             { status: 401 }
              );
            }

             return NextResponse.json({
              success: true,
              user: userData,
              });
    
             } catch (error) {
               return Response.json(
               { message: error.message },
               { status: 500 }
           );
        }
 }    




          