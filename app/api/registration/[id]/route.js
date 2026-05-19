import { connectionDb } from "@/dbConfig/dbConfig";
import User from '@/models/dbModels';
import { NextResponse } from "next/server";

export async function PUT(req, { params }) {
    try {
         await connectionDb()
         const { id } = await params;
         const body = await req.json();
         
         const updatedData = await User.findByIdAndUpdate(
         id,
         body,
        { new: true }
   );

   return NextResponse.json({
      message: "Data Updated",
      data: updatedData
   });

    
    } catch (error) {
         return NextResponse.json(
            {error:error.message},
            {status:500}
         )
    }
}

export async function DELETE(req, { params }) {
    try {
         await connectionDb()
        
        const { id } = await params;
        
        const deleted = await User.findByIdAndDelete(id);

        if (!deleted) {
            return NextResponse.json({ message: "Record not found" },{ status: 404 });
        }
        return NextResponse.json({message: "Deleted successfully"});
    } catch (error) {
    return NextResponse.json({ message: error.message },{ status: 500 });
  }
}