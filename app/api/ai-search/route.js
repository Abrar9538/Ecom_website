import { NextResponse } from "next/server";
import connectDB from "@/app/db";
import Product from "@/app/models/models/Product";

export async function POST(req) {
  const { query } = await req.json();

  if (!query || typeof query !== "string") {
    return NextResponse.json([], { status: 200 });
  }

  await connectDB();

  const products = await Product.find({
    $or: [
      { title: { $regex: query, $options: "i" } },
      { description: { $regex: query, $options: "i" } },
    ],
  }).limit(50);

  return NextResponse.json(products);
}
