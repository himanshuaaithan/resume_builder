import { openAI } from "@/lib/ai.chat";
import { connectToDb } from "@/lib/mongoDb";
import { verifyToken } from "@/middelware/generateToken";
import resumeModel from "@/models/resume.model";
import { apiRespone } from "@/types/apiResponse.types";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { success } from "zod";

export async function POST(req: NextRequest, { params }: { params: Promise<{ resumeId: string }> }) {
    try {

        await connectToDb()

        const body = await req.json()

        const { section, data } = body
        console.log(`this is body data`, section, data)

        const { resumeId } = await params;
        console.log(`this is resuemId ---------> ${resumeId}`)

        const cookieStore = await cookies()
        const token = cookieStore.get('token')?.value

        const user = await verifyToken(token!)

        console.log(`this is user from token -----> ${user}`)

        const resume = await resumeModel.findOneAndUpdate({ _id: resumeId },
            {
                $set: {
                    [section]: data
                }
            },
            {
                returnDocument: "after",
                runValidators: true,
            }
        )

        if (!resume) {
            return NextResponse.json({
                success: false,
                message: "Resume not found",
            }, { status: 404 });
        }

        return NextResponse.json<apiRespone>({
            success: true,
            message: "resume update succesfully",
            data: resume
        }, {
            status: 200
        })
    } catch (error) {
        return NextResponse.json({
            success: true,
            message: "somthing went worng while update resume",
            error
        }, {
            status: 400
        })
    }


}

export async function PATCH(
    req: NextRequest,
    { params }: { params: Promise<{ resumeId: string }> }
) {
    try {
        await connectToDb();

        const { resumeId } = await params;
        const body = await req.json();

        console.log(`genrateing respoen`)
        const aiResponse = await openAI(body);
        console.log(`response aa gyaaaaaaaaaaa ------>>>>> ${aiResponse}`)
        
        
        console.log(`now resume updating `)
        const updatedResume = await resumeModel.findByIdAndUpdate(
            resumeId,
            {
                $set: {
                   [body.task]:aiResponse
                }
            },
            {
                returnDocument: "after"
            }
        );

        console.log("UPDATED RESUME:", updatedResume);

        return NextResponse.json({
            success: true,
            data: updatedResume
        });

    } catch (error) {
        return NextResponse.json({
            success: false,
            message: "Something went wrong",
            error
        }, { status: 500 });
    }
}
