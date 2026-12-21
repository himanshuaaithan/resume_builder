import { openAI, ResumeAiInputError } from "@/lib/ai.chat";
import { connectToDb } from "@/lib/mongoDb";
import { verifyToken } from "@/middelware/generateToken";
import resumeModel from "@/models/resume.model";
import { apiRespone } from "@/types/apiResponse.types";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { IEducation, IProject } from "@/types/resume.types";

export async function POST(req: NextRequest, { params }: { params: Promise<{ resumeId: string }> }) {
    try {
        await connectToDb();

        const body = await req.json();
        const { section, data } = body;
        const { resumeId } = await params;
        const token = (await cookies()).get("token")?.value;

        if (!token) {
            return NextResponse.json({ success: false, message: "Authentication required" }, { status: 401 });
        }

        const userId = await verifyToken(token);
        if (typeof userId !== "string") {
            return NextResponse.json({ success: false, message: "Invalid authentication token" }, { status: 401 });
        }

        if (typeof section !== "string" || !["personalInfo", "education", "experience", "projects", "skills", "summery", "summary"].includes(section)) {
            return NextResponse.json({ success: false, message: "Invalid resume section" }, { status: 400 });
        }

        if (!mongoose.Types.ObjectId.isValid(resumeId)) {
            return NextResponse.json({ success: false, message: "Invalid resume ID" }, { status: 400 });
        }

        const resumeSection = section === "summary" ? "summery" : section;
        const resume = await resumeModel.findOneAndUpdate({ _id: resumeId, userId },
            {
                $set: {
                    [resumeSection]: data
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
            message: "Resume updated successfully",
            data: resume
        }, {
            status: 200
        })
    } catch (error) {
        console.error("Resume update failed:", error);
        return NextResponse.json({
            success: false,
            message: "Something went wrong while updating the resume"
        }, {
            status: 500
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
        const token = (await cookies()).get("token")?.value;

        if (!token) {
            return NextResponse.json({ success: false, message: "Authentication required" }, { status: 401 });
        }

        const userId = await verifyToken(token);
        if (typeof userId !== "string") {
            return NextResponse.json({ success: false, message: "Invalid authentication token" }, { status: 401 });
        }

        if (!mongoose.Types.ObjectId.isValid(resumeId)) {
            return NextResponse.json({ success: false, message: "Invalid resume ID" }, { status: 400 });
        }

        const resume = await resumeModel.findOne({ _id: resumeId, userId });
        if (!resume) {
            return NextResponse.json({ success: false, message: "Resume not found" }, { status: 404 });
        }

        const aiResponse = await openAI(body);
        const task = String(body.task).trim().toLowerCase().replace(/[\s-]+/g, "_");

        if (["skills", "skill", "create_skills"].includes(task)) {
            if (!Array.isArray(aiResponse)) {
                throw new Error("The skills tool did not return a skills array.");
            }
            resume.skills = aiResponse;
        } else if (["summary", "summery", "resume_summary", "create_resume_summary"].includes(task)) {
            if (typeof aiResponse !== "string") {
                throw new Error("The summary tool did not return text.");
            }
            resume.summery = aiResponse;
        } else if (["project", "project_des", "project_description", "create_project_description"].includes(task)) {
            if (typeof aiResponse !== "string") {
                throw new Error("The project-description tool did not return text.");
            }

            const title = String(body.title).trim();
            const projectIndex = resume.projects.findIndex(
                (project: IProject) => project.title.trim().toLowerCase() === title.toLowerCase()
            );
            if (projectIndex >= 0) {
                resume.projects[projectIndex].description = aiResponse;
            } else {
                resume.projects.push({
                    title,
                    description: aiResponse,
                    techStack: Array.isArray(body.techStack) ? body.techStack : [],
                    githubUrl: typeof body.githubUrl === "string" ? body.githubUrl : "",
                    liveUrl: typeof body.liveUrl === "string" ? body.liveUrl : ""
                });
            }
        } else {
            if (typeof aiResponse !== "string") {
                throw new Error("The education-description tool did not return text.");
            }

            const requestedIndex = body.educationIndex;
            const educationIndex = Number.isInteger(requestedIndex)
                ? requestedIndex
                : resume.education.findIndex(
                    (education: IEducation) => education.degree.trim().toLowerCase() === String(body.degree).trim().toLowerCase()
                );

            if (educationIndex < 0 || educationIndex >= resume.education.length) {
                return NextResponse.json({
                    success: false,
                    message: "No matching education entry found. Send educationIndex or an existing degree."
                }, { status: 400 });
            }

            resume.education[educationIndex].description = aiResponse;
        }

        const updatedResume = await resume.save();

        return NextResponse.json({ success: true, data: updatedResume, generated: aiResponse });

    } catch (error) {
        console.error("AI resume update failed:", error);
        return NextResponse.json({
            success: false,
            message: error instanceof Error ? error.message : "Something went wrong while generating resume content"
        }, { status: error instanceof ResumeAiInputError ? 400 : 500 });
    }
}
