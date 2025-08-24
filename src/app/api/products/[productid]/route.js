import { Product } from "@/lib/model/product";
import { NextResponse } from "next/server"
import mongoose from "mongoose";

export async function PUT(req, { params }) {
    const {productid} = await params;
    const filter = { _id: productid };
    const payload = await req.json();
    await mongoose.connect(process.env.connectionStr)
        .then(() => console.log("connected"))
        .catch((err) => console.log(err)); 
    let product = await Product.findOneAndUpdate(filter, payload);
    return NextResponse.json({ result:product, success: true }, { status: 200 })

}
export async function GET(req, { params }) {
    const {productid} = await params;
    const record = { _id: productid };
    await mongoose.connect(process.env.connectionStr)
        .then(() => console.log("connected"))
        .catch((err) => console.log(err)); 
    let product = await Product.findOne(record);
    return NextResponse.json({ result: product , success: true }, { status: 200 })
}

export async function DELETE(req,{params}){
    const {productid} = await params;
    const record = {_id:productid}
    await mongoose.connect(process.env.connectionStr)
    .then(()=>console.log("connected"))
    .catch((err)=>console.log(err));
    let producr = await Product.deleteOne(record);
    return NextResponse.json({result:"Product Deleted",success:true},{status:200})
}