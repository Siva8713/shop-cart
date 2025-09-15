import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { name, email, password } = await req.json();

    // check if already exists
    const existing = await prisma.customer.findUnique({ where: { email } });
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
        role: "customer",
      },
    });

    // Then create Customer linked to that User
    const customer = await prisma.customer.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: "customer",
        userId: user.id, // 👈 link with created user
      },
      include: { user: true },
    });

    return NextResponse.json({
      message: "Customer registered successfully",
      customer,
    });
  } catch (err) {
    console.error("Register Error:", err);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
