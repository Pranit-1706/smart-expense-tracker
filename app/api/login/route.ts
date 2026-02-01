import connectDB from "@/lib/db";
import User from "@/models/User";
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken";
import { NextResponse } from "next/server";

export async function POST(req: Request){
    try{
        await connectDB();
        const {email, password} = await req.json();

        const existingUser = await User.findOne({email});
        if(!existingUser){
            return new Response(
                JSON.stringify({error: "Invalid Credentials"}),
                {status: 400}
            );
        }

        const isPasswordCorrect =await bcrypt.compare(password, existingUser.password)
        if(!isPasswordCorrect){
            return new Response(
                JSON.stringify({error: "Invalid Credentials"}),
                {status:400}
            )
        }

        const JWT_SECRET = process.env.JWT_SECRET!;

        const token = jwt.sign(
            {userId: existingUser._id},
            JWT_SECRET,
            {expiresIn: "24h"}
        )

        const response = NextResponse.json(
            {message:"Login successful", token},
            {status: 200}
        )

        response.cookies.set("token", token,{
            httpOnly:true,
            secure: process.env.NODE_ENV==="production",
            maxAge: 86400, // 24 hours in seconds
            path: "/",
            sameSite: "lax"
        })

        return response;
    }catch(err){
        console.log(err)
        return new Response(
            JSON.stringify({error: "Internal Server Error"}),
            {status: 500}
        )
    }
}