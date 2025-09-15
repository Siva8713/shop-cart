import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { prisma } from "@/lib/prisma";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import type { NextAuthOptions } from "next-auth";

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
        role: { label: "Role", type: "text" }, // "customer" | "retailer"
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password || !credentials?.role)
          return null;

        const user =
          credentials.role === "retailer"
            ? await prisma.retailer.findUnique({
                where: { email: credentials.email },
                include: { user: true },
              })
            : await prisma.customer.findUnique({
                where: { email: credentials.email },
                include: { user: true },
              });

        if (!user) return null;

        const valid = await bcrypt.compare(credentials.password, user.password);
        if (!valid) return null;

        return { ...user.user, role: user.role };
      },
    }),
  ],
  session: { strategy: "database" },
  pages: {
    signIn: "/auth/login",
  },
  callbacks: {
    async session({ session, user }) {
      if (session.user) {
        session.user.id = user.id;
        session.user.role = user.role;
      }
      return session;
    },
  },
};
