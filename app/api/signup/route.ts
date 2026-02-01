import connectDB from "@/lib/db";
import User from "@/models/User";
import bcrypt from "bcryptjs"

export async function POST(req: Request){
    try{
        await connectDB();
        const {name, email, password} = await req.json();

        const existingUser = await User.findOne({email});
        if(existingUser){
            return new Response(
                JSON.stringify({error: "Email already registered"}),
                {status: 400}
            )
        }

        const hashedPass = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            name,
            email,
            password: hashedPass,
        });

        return new Response(
            JSON.stringify({message: "User created successfully"}),
            {status:201}
        );
    }catch(err){
        console.error(err);
        return new Response(
            JSON.stringify({error: "Failed to signup"}),
            {status:500}
        );
    }
}