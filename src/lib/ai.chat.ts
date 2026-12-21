import {
    createDescriptionForEducation,
    createProjectDescription,
    createResumeSummary,
    createSkills
} from "./ai.tools";

type ResumeAiRequest = {
    task: string;
    role?: string;
    experience?: string;
    degree?: string;
    batch?: string;
    title?: string;
    techStack?: string[];
};

export class ResumeAiInputError extends Error {}

function getTask(task: string) {
    return task.trim().toLowerCase().replace(/[\s-]+/g, "_");
}

function getText(content: unknown): string {
    if (typeof content === "string") return content.trim();
    if (Array.isArray(content)) {
        return content
            .flatMap((part) => {
                if (typeof part === "string") return [part];
                if (part && typeof part === "object" && "text" in part && typeof part.text === "string") {
                    return [part.text];
                }
                return [];
            })
            .join("")
            .trim();
    }

    throw new Error("AI tool returned an unsupported response.");
}

function getSkills(content: unknown): string[] {
    const text = getText(content);
    const json = text.match(/\[[\s\S]*\]/)?.[0];

    if (!json) {
        throw new Error("AI did not return skills as a JSON array.");
    }

    const skills: unknown = JSON.parse(json);
    if (!Array.isArray(skills) || !skills.every((skill) => typeof skill === "string")) {
        throw new Error("AI returned an invalid skills array.");
    }

    return skills.map((skill) => skill.trim()).filter(Boolean);
}

export async function openAI(input: ResumeAiRequest): Promise<string | string[]> {
    if (!input || typeof input.task !== "string" || !input.task.trim()) {
        throw new ResumeAiInputError("A task is required to generate resume content.");
    }

    switch (getTask(input.task)) {
        case "summary":
        case "summery":
        case "resume_summary":
        case "create_resume_summary": {
            if (typeof input.role !== "string" || !input.role.trim()) {
                throw new ResumeAiInputError("A role is required to generate a summary.");
            }
            const result = await createResumeSummary.invoke({
                role: input.role,
                experience: input.experience ?? ""
            });
            return getText(result);
        }

        case "skill":
        case "skills":
        case "create_skills": {
            if (typeof input.role !== "string" || !input.role.trim()) {
                throw new ResumeAiInputError("A role is required to generate skills.");
            }
            const result = await createSkills.invoke({ role: input.role });
            return getSkills(result);
        }

        case "education":
        case "education_des":
        case "education_description":
        case "education_description_generation":
        case "create_description_for_education":
        case "create_description_for_eduction": {
            if (typeof input.degree !== "string" || !input.degree.trim()) {
                throw new ResumeAiInputError("A degree is required to generate an education description.");
            }
            const result = await createDescriptionForEducation.invoke({
                degree: input.degree,
                batch: input.batch ?? ""
            });
            return getText(result);
        }

        case "project":
        case "project_des":
        case "project_description":
        case "create_project_description": {
            if (typeof input.title !== "string" || !input.title.trim()) {
                throw new ResumeAiInputError("A project title is required to generate a project description.");
            }
            const result = await createProjectDescription.invoke({
                title: input.title,
                techStack: input.techStack
            });
            return getText(result);
        }

        default:
            throw new ResumeAiInputError(`Unsupported resume AI task: ${input.task}`);
    }
}
