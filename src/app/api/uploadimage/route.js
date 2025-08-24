import { NextResponse } from "next/server"
import { writeFile, mkdir } from "fs/promises"
import path from "path"

export async function POST(req) {
    const data = await req.formData()
    const file = data.get('file')
    if (!file) {
        return NextResponse.json({ result: 'No file uploaded', success: false }, { status: 400 })
    }
    const byteData = await file.arrayBuffer()
    const buffer = Buffer.from(byteData)

    const uploadDir = path.join(process.cwd(), "public", "image");
    await mkdir(uploadDir, { recursive: true });

    // Handle spaces in filenames
    const safeFileName = file.name.replace(/\s+/g, "_");
    const filePath = path.join(uploadDir, safeFileName);

    // Save file
    await writeFile(filePath, buffer);
    
    return NextResponse.json({ result: 'File uploaded successfully', success: true }, { status: 200 })
}