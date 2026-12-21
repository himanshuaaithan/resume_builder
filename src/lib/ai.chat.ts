import { HumanMessage } from "@langchain/core/messages";

import { ChatCohere } from "@langchain/cohere"
import { createAgent } from "langchain";
import {
    createResumeSummary,
    createSkills,
    createDescriptionForEduction,
    createProjectDescription
} from "./ai.tools";
import { json } from "zod";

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
});


export async function openAI(prompt: object) {
    try {

        const response = await agent.invoke({
            messages: [
                new HumanMessage(
                    `Select the appropriate resume tool based on this data.

                    User Data: ${JSON.stringify(prompt)}`
                )
            ]
        });

        const finalResponse = response.messages.at(-1)?.content;

        return finalResponse;

    } catch (error) {
        console.error("AI ERROR:", error);
        throw error;
    }
}
