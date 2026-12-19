import jwt from 'jsonwebtoken'
import { NextResponse } from 'next/server';

export async function generateToken(email: string, id: string) {
    return jwt.sign({
        email: email,
        id: id
    }, process.env.JWT!)
}

export async function verifyToken(Token: string) {
    try {
        const decoded = jwt.verify(Token, process.env.JWT!);

        if (!decoded || typeof decoded === 'string' || !('id' in decoded)) return NextResponse.json({
            success: false,
            message: "Invalid token"
        }, { status: 401 });

        return decoded.id

    } catch (error) {
        return null;
    }
}