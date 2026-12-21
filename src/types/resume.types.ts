import mongoose from "mongoose";

export interface IPersonalInfo {
    name: string;
    email: string;
    phone: string;
    linkdIn?: string;
    github?: string;
    portfolio?: string;

}

export interface IEducation {
    institution: string;
    degree: string;
    startDate: Date;
    endDate: Date;
    description?: string;
}

export interface IExperience {
    company: string;
    position: string;
    startDate: Date;
    endDate?: Date;
}

export interface IProject {
    title: string;
    description: string;
    techStack: string[];
    githubUrl: string;
    liveUrl: string
}

export interface ISkill {
    category: string;
    skills: string[];
}


export interface iResume {
    userId: mongoose.Types.ObjectId;
    personalInfo: IPersonalInfo;
    education: IEducation[];
    experience: IExperience[];
    projects: IProject[];
    skills: ISkill[];
    createdAt?: Date;
    updatedAt?: Date;
    summery:string
}