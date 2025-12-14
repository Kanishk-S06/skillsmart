import { PrismaAdapter } from "@auth/prisma-adapter"
import { db } from "@/lib/db"
import bcrypt from "bcrypt"
import Credentials from "next-auth/providers/credentials"
import type { NextAuthOptions } from "next-auth"

export const authConfig: NextAuthOptions = {
  adapter: PrismaAdapter(db),

  session: {
    strategy: "jwt", // now correctly typed
  },

  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: {},
        password: {},
      },

      authorize: async (credentials) => {
        if (!credentials?.email || !credentials.password) return null

        const user = await db.user.findUnique({
          where: { email: credentials.email },
        })

        if (!user || !user.password) return null

        const isValid = await bcrypt.compare(
          credentials.password,
          user.password
        )

        return isValid ? user : null
      },
    }),
  ],
}
