import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { name, email, password, storeName } = await req.json();

    if (!name || !email || !password || !storeName) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    // Check if retailer already exists
    const existing = await prisma.retailer.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { error: "Email already registered" },
        { status: 400 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // First create a User
    const user = await prisma.user.create({
      data: {
        email,
        name,
        password: hashedPassword,
        role: "retailer",
      },
    });

    // Then create Retailer linked to that User
    const retailer = await prisma.retailer.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: "retailer",
        storeName,
        userId: user.id,
      },
      include: { user: true },
    });

    return NextResponse.json({
      message: "Retailer registered successfully",
      retailer,
    });
  } catch (err) {
    console.error("Retailer Register Error:", err);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
