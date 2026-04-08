import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Order from "@/models/Order";

export async function GET() {
  try {
    await dbConnect();
    const orders = await Order.find().sort({ createdAt: -1 }).populate("user", "name email");
    return NextResponse.json(orders);
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    await dbConnect();
    const { id, status } = await request.json();
    const order = await Order.findByIdAndUpdate(id, { status }, { new: true });
    return NextResponse.json(order);
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json({ error: "Failed to update order" }, { status: 500 });
  }
}
