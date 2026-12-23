import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "@/middelware/generateToken";
import { success } from "zod";
import userModel from "@/models/user.model";
import { connectToDb } from "@/lib/mongoDb";
export async function GET(req:NextRequest){

   try {

    connectToDb()
     const cookieStore = await cookies()
    const token = cookieStore.get('token')?.value

    if(!token){
        return NextResponse.json({
            success:false,
            message:'token not found '
        })
    }

   const userID = await verifyToken(token!)

   const user = await userModel.findOne({_id:userID})

   return NextResponse.json({
    success:true,
    message:'user fatched successfully',
    data:user.data
   })
   } catch (error) {
    console.log(error)
    return NextResponse.json({
        success:false,
        message:'somthing went worng',
        error:error
    })
   }
}