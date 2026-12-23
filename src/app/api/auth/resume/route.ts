import { connectToDb } from "@/lib/mongoDb";
import { verifyToken } from "@/middelware/generateToken";
import resumeModel from "@/models/resume.model";
import { apiRespone } from "@/types/apiResponse.types";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {

    try {
        await connectToDb()

        const cookieStore = await cookies()

        console.log(cookieStore.get("token"))

        const token = cookieStore.get("token")?.value

        if (!token) return NextResponse.json<apiRespone>({
            success: false,
            message: 'Authentication required. Please log in.'
        }, {
            status: 401
        })

        const user = await verifyToken(token)

        console.log(user)
        const resume = await resumeModel.create({
            userId: user
        })

      return  NextResponse.json({
            success: true,
            messsage: 'resume is create',
        }, {
            status: 200
        })

    } catch (error) {

       return NextResponse.json({
            success: false,
            message: "something went worng while createing resume ",
            error
        }, {
            status: 500
        })

    }
}