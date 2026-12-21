import { ChatCohere } from "@langchain/cohere";
import { tool } from "langchain";
import * as z from "zod";

const model = new ChatCohere({
    model: "command-a-03-2025",
    temperature: 0,
    maxRetries: 2,
    apiKey: process.env.API_KEY!
});

export const createResumeSummary = tool(
    async ({ role, experience }) => {
        const response = await model.invoke(`
            Write a concise, professional resume summary for this candidate.
            Role: ${role}
            Experience: ${experience || "Not provided"}
            Return only the summary text.
        `);

        return response.content;
    },
    {
        name: "create_resume_summary",
        description: "Generate a professional resume summary for the provided role and experience.",
        schema: z.object({
            role: z.string().describe("The target job role"),
            experience: z.string().optional().describe("The candidate's experience")
        })
    }
);

export const createSkills = tool(
    async ({ role }) => {
        const response = await model.invoke(`
            List relevant technical skills for a ${role}.
            Return only a valid JSON array of strings, for example ["Java", "Spring Boot"].
            Do not include markdown or any text outside the JSON array.
        `);

        return response.content;
    },
    {
        name: "create_skills",
        description: "Generate a JSON array of skills relevant to the user's job role.",
        schema: z.object({
            role: z.string().describe("The user's job role or profession")
        })
    }
);

export const createDescriptionForEducation = tool(
    async ({ degree, batch }) => {
        const response = await model.invoke(`
            Write a concise resume education description.
            Degree or program: ${degree}
            Batch or graduation year: ${batch || "Not provided"}
            Return only the description text.
        `);

        return response.content;
    },
    {
        name: "create_description_for_education",
        description: "Generate a resume description for an education entry.",
        schema: z.object({
            degree: z.string(),
            batch: z.string().optional()
        })
    }
);

export const createProjectDescription = tool(
    async ({ title, techStack }) => {
        const response = await model.invoke(`
            Write a concise, professional resume description for this project.
            Project: ${title}
            Technologies: ${techStack?.join(", ") || "Not provided"}
            Return only the description text.
        `);

        return response.content;
    },
    {
        name: "create_project_description",
        description: "Generate a resume-ready description for a project.",
        schema: z.object({
            title: z.string(),
            techStack: z.array(z.string()).optional()
        })
    }
);
