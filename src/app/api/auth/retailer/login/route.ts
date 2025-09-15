import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    // Check if retailer exists
    const retailer = await prisma.retailer.findUnique({
      where: { email },
      include: { user: true },
    });

    if (!retailer) {
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 401 }
      );
    }

    const isValid = await bcrypt.compare(password, retailer.password);
    if (!isValid) {
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 401 }
      );
    }

    return NextResponse.json({
      message: "Login successful",
      retailer: {
        id: retailer.id,
        name: retailer.name,
        email: retailer.email,
        role: retailer.role,
        storeName: retailer.storeName,
        user: {
          id: retailer.user.id,
          email: retailer.user.email,
          role: retailer.user.role,
        },
      },
    });
  } catch (err) {
    console.error("Retailer Login Error:", err);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
