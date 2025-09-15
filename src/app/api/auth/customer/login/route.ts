import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    const customer = await prisma.customer.findUnique({
      where: { email },
      include: { user: true },
    });

    if (!customer) {
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 401 }
      );
    }

    const isValid = await bcrypt.compare(password, customer.password);
    if (!isValid) {
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 401 }
      );
    }

    // ✅ Set cookie with session
    const response = NextResponse.json({
      message: "Login successful",
      customer: {
        id: customer.id,
        name: customer.name,
        email: customer.email,
        role: customer.role,
      },
    });

    response.cookies.set(
      "session",
      JSON.stringify({
        id: customer.id,
        role: customer.role,
      }),
      {
        httpOnly: true,
        path: "/",
      }
    );

    return response;
  } catch (err) {
    console.error("Login Error:", err);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
