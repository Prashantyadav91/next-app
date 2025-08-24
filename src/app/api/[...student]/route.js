import { NextResponse } from "next/server";

export async function GET(req,cont){
    const studentDetails = cont.params.student;
    console.log(studentDetails);
    return NextResponse.json({result:studentDetails},{status:200});
}