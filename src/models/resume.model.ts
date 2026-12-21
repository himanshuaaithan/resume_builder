import { iResume } from "@/types/resume.types";
import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema<iResume>({
    userId: {
        type: mongoose.Types.ObjectId,
        ref: 'user',
        required: true,
        index: true
    },
    summery:{
        type:String,
        default:''
    },
    personalInfo: {
        name: {
            type: String,
            default: ''
        },
        email: {
            type: String,
            default: ''
        },
        phone: {
            type: String,
            default: ''
        },
        linkedIn: String,
        github: String,

    },

    education: [{
        institution: {
            type: String,
            default: ''
        },
        degree: {
            type: String,
            default: ''
        },
        startDate: {
            type: Date,
            default: ''
        },
        endDate: {
            type: Date,
            default: ''
        },
        description: {
            type: String,
            default: ''
        }
    }],

    experience: [{
        company: {
            type: String,
            default: ''
        },
        position: {
            type: String,
            default: ''
        },
        startDate: {
            type: Date,
            default: ''
        },
        endDate: {
            type: Date,
            default: ''
        }
    }],

    projects: [{
        title: {
            type: String,
            default: ''
        },
        description: {
            type: String,
            default: ''
        },
        techStack: {
            type: [String],
            default: []
        },
        githubUrl: {
            type: String,
            default: ''
        },
        liveUrl: {
            type: String,
            default: ''
        },
    }],

    skills: {
        type: [String],
        default: []
    }
})

const resumeModel = mongoose.models.resume || mongoose.model('resume', resumeSchema)

export default resumeModel