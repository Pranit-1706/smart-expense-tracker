import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

export default async function middleware(req: NextRequest) {
    const cookie = req.cookies.get("token");
    const token = cookie?.value;

    if(!token){
        return NextResponse.redirect(new URL("/login", req.url));
    }
    try{
        const secret = new TextEncoder().encode(process.env.JWT_SECRET);

        await jwtVerify(token, secret);
        return NextResponse.next();
    }catch(err){
        return NextResponse.redirect(new URL("/login", req.url));
    }
}

export const config ={
    matcher: ["/dashboard/:path*", "/expenses/:path*"]
}