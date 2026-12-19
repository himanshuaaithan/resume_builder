import userModel from "@/models/user.model";
import { apiRespone } from "@/types/apiResponse.types";
import { registerBody } from "@/types/user.types";
import { NextRequest, NextResponse } from "next/server";
import { generateToken } from "@/middelware/generateToken";
import { connectToDb } from "@/lib/mongoDb";

export async function POST(req: NextRequest) {
    try {

        await connectToDb()
        const body: registerBody = await req.json()
        console.log(body)

        const { name, email, phoneNo, password } = body

        if (!name || !email || !password) return NextResponse.json<apiRespone>({
            success: false,
            message: 'all field is required',
        }, {
            status: 400
        })

        const isUserAlreadyExits = await userModel.findOne({ email })

        if (isUserAlreadyExits) return NextResponse.json<apiRespone>({
            success: false,
            message: 'user alrady exits with this email'
        }, {
            status: 409
        })

        const user = await userModel.create({
            name, email, password, phoneNo
        })

        const response = NextResponse.json<apiRespone>({
            success: true,
            message: 'user register successfully',
            data: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        }, {
            status: 200
        })


        const token = await generateToken(user.email, user._id.toString())

        response.cookies.set('token', token, {
            httpOnly: true,
            secure:process.env.NODE_ENV === 'production',
            maxAge: 60 * 60 * 24 * 7,
            path: '/'
        })

        console.log('Cookie:',response.cookies.get('token'))

        console.log('Set-Cookie:',response.headers.get('set-cookie'))

        return response
    } catch (error) {
        console.log("Register Error:", error);
        return NextResponse.json({
            success: true,
            message: 'somting went worng while register',
        }, {
            status: 500
        })
    }
}