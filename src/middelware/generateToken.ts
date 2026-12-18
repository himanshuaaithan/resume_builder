import jwt from 'jsonwebtoken'

export async function generateToken(email: string, id:string ) {
    return jwt.sign({
        email: email,
        id: id
    }, process.env.JWT!)
}