import connectDB from "@/lib/db";
import Expense from "@/models/Expense";
import { jwtVerify } from "jose";
import { NextResponse , NextRequest} from "next/server";
import {getUserIdFromRequest} from "@/utils/auth"


export async function GET(req: NextRequest){
    try{
        await connectDB();

        const userId =await getUserIdFromRequest(req);

        if(!userId) return NextResponse.json({error: "Unauthorised"}, {status:401});

        const expense = await Expense.find({userId}).sort({date: -1});
        return NextResponse.json({expense}, {status:200});
    }catch(err){
        return NextResponse.json({error: "Internal Server Error"}, {status: 500});
    }
}

export async function POST(req: NextRequest){
    try{
        await connectDB();
        const {title,amount,category,date,isRecurring} =await req.json();

        const userId = await getUserIdFromRequest(req);
        const expense = await Expense.create({userId, title, amount: Number(amount), category, 
            date: date || new Date, 
            isRecurring:isRecurring ||false })

        return NextResponse.json({message: "Expense Created", expense}, {status: 201});
    }catch(err){
        return NextResponse.json({error: "Internal Server Error"}, {status: 500})
    }
}