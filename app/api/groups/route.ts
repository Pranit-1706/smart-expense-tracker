import connectDB from "@/lib/db";
import Group from "@/models/Group";
import { getUserIdFromRequest } from "@/utils/auth";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    try {
        await connectDB();
        const userId = await getUserIdFromRequest(req);

        if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const groups = await Group.find({ userId }).sort({ name: 1 });
        return NextResponse.json({ groups }, { status: 200 });
    } catch (err) {
        console.error('Error fetching groups:', err);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

export async function POST(req: NextRequest) {
    try {
        await connectDB();
        const { name } = await req.json();
        const userId = await getUserIdFromRequest(req);

        if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        if (!name || !name.trim()) {
            return NextResponse.json({ error: "Group name is required" }, { status: 400 });
        }

        // Check if group already exists
        const existingGroup = await Group.findOne({ userId, name: name.trim() });
        if (existingGroup) {
            return NextResponse.json({ error: "Group already exists" }, { status: 400 });
        }

        const group = await Group.create({ userId, name: name.trim() });
        return NextResponse.json({ message: "Group created", group }, { status: 201 });
    } catch (err) {
        console.error('Error creating group:', err);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
