import * as z from "zod"
import { tool } from "langchain"
import { ChatCohere } from "@langchain/cohere"

const model = new ChatCohere({
    model: "command-a-03-2025",
    temperature: 0,
    maxRetries: 2,
    apiKey: process.env.API_KEY!
})

export const createResumeSummary = tool(
    async ({ role, experience }) => {
        const response = await model.invoke(`
            Generate a professional resume summary.

            Role: ${role}
            Experience: ${experience}

            Return only the resume summary.
        `);

        return response.content;
    },
    {
        name: "create_resume_summary",
        description: "Generate a professional resume summary.",
        schema: z.object({
            role: z.string(),
            experience: z.string()
        })
    }
);


export const createSkills = tool(
    async ({ role }) => {
        const response = await model.invoke(`create skiils basede on thsi ${role}`)
        return response.content
    },

    {
        name: "create_Skill",
        description: "Genrate skills based on role like if user say mern stake dev give them skiil based on mern develpoer, skills like if user say mern to mern me use hone wale tech stakc like hmtl css js react next ts etc",
        schema: z.object({
            role: z.string().describe("The user's job role or profession")
        })
    }
)


export const createDescriptionForEduction = tool(


    async ({ degree, batch }) => {
        const response = await model.invoke(` create description for the resume basde ${degree} or ${batch}`)
        return response.content
    },
    {
        name: "create_description_for_eduction",
        description: "Genrate description based on description",
        schema: z.object({
            degree: z.string(),
            batch: z.string()
        })

    }
)


export const createProjectDescription = tool(

    async ({ title }) => {
        const response = await model.invoke(` create description for the project basde on title you get  ${title}`)
        return response.content
    },

    {
        name: "create_description_for_eduction",
        description: "Genrate description based on description",
        schema: z.object({
            title: z.string(),
        })

    }
)


