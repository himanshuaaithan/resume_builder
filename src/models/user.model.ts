import { IUser } from "@/types/user.types";
import mongoose from "mongoose";
import bcrypt from 'bcrypt'


const userSchema = new mongoose.Schema<IUser>({
    name: {
        type: String,
        required: [true, 'name is required'],
        min: [3, 'min len of name is 3']
    },
    email: {
        type: String,
        required: [true, 'email is required'],
    },
    password: {
        type: String,
        requried: [true, 'password is required'],
        min: [6, 'min len of password is 6']
    },
    phoneNo: {
        type: String,
        match: [/^[0-9]{10}$/, 'Please enter a valid 10 digit phone number'],
    },
})

userSchema.pre('save', async function () {
    if (!this.isModified('password')) return
    this.password = await bcrypt.hash(this.password, 10)
})

userSchema.methods.validatePassword = async function (password:string) {
    return bcrypt.compare(password,this.password);
    
}

const userModel = mongoose.models.user || mongoose.model('user', userSchema)

export default userModel