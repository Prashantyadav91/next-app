import { user } from "@/util/db";
import { NextResponse } from "next/server";

export function GET(){
    const data = user;
    return NextResponse.json(data,{status: 200});
}

export async function POST(req){
    const payload = await req.json()
    if(!payload.name || !payload.age || !payload.email){
        return NextResponse.json({message: "Please provide all fields",success:false},{status: 400});
    }
    return NextResponse.json({message: "User added successfully!", success: true},{status: 201});
}

