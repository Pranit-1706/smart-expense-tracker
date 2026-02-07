import connectDB from "@/lib/db";
import Expense from "@/models/Expense";
import { getUserIdFromRequest } from "@/utils/auth";
import { error } from "console";
import { NextRequest, NextResponse } from "next/server";

export async function DELETE(req: NextRequest, {params}: {params: Promise<{id: string}>}){
    try{
        await connectDB();
        const resolvedParams = await params;
        const expenseId = resolvedParams.id;
        const userId =await getUserIdFromRequest(req);

        if(!userId) return NextResponse.json({error: "Unauthorised"}, {status: 401});

        const result = await Expense.deleteOne({_id: expenseId, userId});
        // console.log(userId);
        // console.log(expenseId);
        if(result.deletedCount == 0) return NextResponse.json({error: "Expense not found"}, {status:404})

        return NextResponse.json({message: "Expense Deleted"}, {status: 200})
    }catch(err){
        return NextResponse.json({error: "Internal Server Error"}, {status: 500});
    }

}

export async function PUT(req: NextRequest, {params}: {params: Promise<{id: string}>}){
    try{
        await connectDB();
        const resolvedParams = await params;
        const expenseId = resolvedParams.id;
        const userId =await getUserIdFromRequest(req);

        if(!userId) return NextResponse.json({error: "Unauthorised"}, {status: 401});

        const updatedData =await req.json();
        console.log("PUT /api/expenses/[id] - Received data:", updatedData); // Debug log
        
        // Handle group field - convert empty string to null
        if (updatedData.group !== undefined) {
            updatedData.group = updatedData.group && updatedData.group.trim() !== "" ? updatedData.group : null;
        }
        
        console.log("PUT /api/expenses/[id] - After processing group:", updatedData.group); // Debug log

        const result = await Expense.findOneAndUpdate(
            {_id: expenseId, userId}, 
            {$set: updatedData},
            {new: true, runValidators: true, strict: false}
        );
        
        console.log("PUT /api/expenses/[id] - Updated expense:", result); // Debug log
        
        if(!result) return NextResponse.json({error: "Expense Couldn't be found"}, {status: 404})
        
        return NextResponse.json({message: "Expense Updated", result}, {status:200})
    }catch(err){
        console.error("PUT /api/expenses/[id] - Error:", err); // Debug log
        return NextResponse.json({error: "Internal Server Error"}, {status: 500})
    }
}