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
        const {title, amount, category, date, dueDate, status, isRecurring, isPaid, group} = await req.json();

        const userId = await getUserIdFromRequest(req);
        
        console.log("POST /api/expenses - Received data:", { title, amount, category, date, dueDate, status, isRecurring, isPaid, group }); // Debug log
        
        const expenseData: any = {
            userId, 
            title, 
            amount: Number(amount), 
            category,
            status: status || 'completed',
            isRecurring: isRecurring || false,
            isPaid: isPaid !== undefined ? isPaid : true,
            group: group && group.trim() !== "" ? group : null
        };

        // Set date or dueDate based on status
        if (expenseData.status === 'pending') {
            expenseData.dueDate = dueDate || new Date();
        } else {
            expenseData.date = date || new Date();
        }

        console.log("POST /api/expenses - Creating expense with data:", expenseData); // Debug log

        const expense = await Expense.create(expenseData);
        
        console.log("POST /api/expenses - Created expense:", expense); // Debug log

        return NextResponse.json({message: "Expense Created", expense}, {status: 201});
    }catch(err){
        console.error('Error creating expense:', err);
        return NextResponse.json({error: "Internal Server Error"}, {status: 500})
    }
}