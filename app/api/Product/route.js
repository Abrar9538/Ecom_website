import { NextResponse } from "next/server";
import connectDB from "@/app/db";
import Product from "@/app/models/models/Product";

export async function GET() {
    await connectDB();
    const products = await Product.find();
    return NextResponse.json(products);
}