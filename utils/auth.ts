import { jwtVerify } from "jose";
import { NextRequest } from "next/server";

export async function getUserIdFromRequest(req: NextRequest) {
    try{
        const token = req.cookies.get("token")?.value;
        if (!token) return null;

        const secret = new TextEncoder().encode(process.env.JWT_SECRET!);
        const { payload } = await jwtVerify(token, secret);
        return payload.userId;
    }catch(err){
        return null;
    }
}