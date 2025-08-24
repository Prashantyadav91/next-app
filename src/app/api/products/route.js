import { NextResponse } from "next/server"
import mongoose from "mongoose";
import { Product } from "@/lib/model/product";


export async function GET() {
    let data = [];
    let success = true;
    try {
        await mongoose.connect(process.env.connectionStr)
            .then(() => console.log("connected"))
            .catch((err) => console.log(err));
        data = await Product.find();
    }
    catch (err) {
        data = { result: "Error in fetching data" }
        success=false;
    }
    return NextResponse.json({ result: data, success: true }, { status: 200 })
}

export async function POST(req) {
    const payload = await req.json();
    await mongoose.connect(process.env.connectionStr)
        .then(() => console.log("connected"))
        .catch((err) => console.log(err));
    let product = new Product(payload)
    const result = await product.save();
    return NextResponse.json({ result: result, success: true }, { status: 200 })
}