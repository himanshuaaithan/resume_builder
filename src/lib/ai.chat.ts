import { HumanMessage } from "@langchain/core/messages";
import { SystemMessage } from "@langchain/core/messages";
import { ChatCohere } from "@langchain/cohere"
import { createAgent } from "langchain";
import {
    createResumeSummary,
    createSkills,
    createDescriptionForEduction,
    createProjectDescription
} from "./ai.tools";

const model = new ChatCohere({
    model: "command-a-03-2025",
    temperature: 0,
    maxRetries: 2,
    apiKey: process.env.API_KEY!
})


const agent = createAgent({
    model,
    tools: [
        createResumeSummary,
        createSkills,
        createDescriptionForEduction,
        createProjectDescription,
    ],
    systemPrompt: `
        You are a professional resume-building assistant.

        You have access to these tools:

        1. create_resume_summary:
           Use this to create professional resume summaries.

        2. create_Skill:
           Use this to generate skills based on a job role.

        3. create_description_for_eduction:
           Use this to generate education descriptions.

        4. create_project_description:
           Use this to generate project descriptions.

        Always select the appropriate tool based on the user's request.
        Do not call unrelated tools.
    `,
});


export async function openAI(promt: string) {

    const response = await agent.invoke({
        messages: [
            {
                role: "user",
                content: promt,
            },
        ]
    })

    return response.messages
}




