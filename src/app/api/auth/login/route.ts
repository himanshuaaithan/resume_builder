import userModel from "@/models/user.model";
import { apiRespone } from "@/types/apiResponse.types";
import { loginBody } from "@/types/user.types";
import { NextRequest, NextResponse } from "next/server";
import { generateToken } from "@/middelware/generateToken";
import { connectToDb } from "@/lib/mongoDb";


export async function POST(req: NextRequest) {
    try {

        await connectToDb()
        const body: loginBody = await req.json()

        const { email, password } = body

        if (!email || !password) return NextResponse.json<apiRespone>({
            success: false,
            message: 'all field is required',
        }, {
            status: 400
        })

        const isUserExits = await userModel.findOne({ email })

        if (!isUserExits) return NextResponse.json<apiRespone>({
            success: false,
            message: 'user not found '
        }, {
            status: 409
        })

        const vaildPass = await isUserExits.validatePassword(password)

        if (!vaildPass) return NextResponse.json<apiRespone>({
            success: false,
            message: 'invaild credantiol'
        }, {
            status: 409
        })


        const response = NextResponse.json<apiRespone>({
            success: true,
            message: 'user login successfully',
            data: {
                id: isUserExits._id,
                name: isUserExits.name,
                email: isUserExits.email
            }
        }, {
            status: 200
        })


        const token = await generateToken(isUserExits.email, isUserExits._id.toString())

        response.cookies.set('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 60 * 60 * 24 * 7,
            path: '/'
        })

        return response
    } catch (error) {
        console.log("Register Error:", error);
        return NextResponse.json({
            success: false,
            message: 'somting went worng while login',
        }, {
            status: 500
        })
    }
}