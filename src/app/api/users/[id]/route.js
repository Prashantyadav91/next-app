import { user } from "@/util/db";
import { NextResponse } from "next/server";

export async function GET(req,{params}){
    const data = user;
    let {id} = await params;
    const userData = data.filter((item)=>item.id == id)
    return NextResponse.json(
        userData.length == 0 ?{result: "User not found",success: false}:{result: userData,success: true},
        {status: 200});
}

export async function PUT(req,{params}){
    const payload = await req.json()
    let {id} = await params;
    payload.id = id;

    if( !payload.id || !payload.name || !payload.age || !payload.email){
       return NextResponse.json({result: "All feilds are required", success: false},{status:400})

    }
    return NextResponse.json({result: payload,success:true},{status:200})
}

export function DELETE(req,{params}){
    let {id} = params;
    if(id){
        return NextResponse.json({result:"User deleted!",success:true},{status:200})
    }
    else{
        return NextResponse.json({result:"Something wents wrong!",success:false},{status:400})
    }
}