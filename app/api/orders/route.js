import { NextResponse } from "next/server";
import connectDB from "@/app/db";
import Order from "@/app/models/models/Order";

export async function POST(req) {
  const body = await req.json();
  const { customerName, society, block, flat, contact, items } = body;

  if (
    !customerName ||
    !society ||
    !flat ||
    !contact ||
    !Array.isArray(items) ||
    items.length === 0
  ) {
    return NextResponse.json(
      { error: "Please provide all delivery details and at least one cart item." },
      { status: 400 }
    );
  }

  await connectDB();

  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  const order = await Order.create({
    customerName,
    society,
    block,
    flat,
    contact,
    items,
    total,
  });

  return NextResponse.json({
    orderId: order._id,
    message: "Order placed successfully.",
  });
}
