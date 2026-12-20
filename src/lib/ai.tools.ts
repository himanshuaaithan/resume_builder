import * as z from "zod"
import { tool } from "langchain"

export const createResumeSummary = tool(
    async ({ role, experience }) =>
        `Create a professional resume summary for a ${role} with ${experience} of experience.`,
    {
        name: "create_resume_summary",
        description: "Generate a professional resume summary based on the user's job role and work experience.",
        schema: z.object({
            role: z.string().describe("The user's job role or profession"),
            experience: z.string().describe("The user's total work experience"),
        }),
    }
);


export const createSkills = tool(
    async ({role})=> `create skiils basede on thsi ${role}`,

    {
        name:"create_Skill",
        description:"Genrate skills based on role like if user say mern stake dev give them skiil based on mern develpoer",
        schema:z.object({
            role:z.string().describe("The user's job role or profession")
        })
    }
)


export const createDescriptionForEduction = tool(
    async ({degree, batch})=> ` create description for the resume basde ${degree} or ${batch}`,
    {
        name:"create_description_for_eduction",
        description:"Genrate description based on description",
        schema:z.object({
            degree:z.string(),
            batch:z.string()
        })

    }
)


export const createProjectDescription = tool(
    async ({title })=> ` create description for the resume basde ${title} `,
    {
        name:"create_description_for_eduction",
        description:"Genrate description based on description",
        schema:z.object({
            title:z.string(),
        })

    }
)


