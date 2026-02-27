import { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import prisma from "./prisma";

export const authOptions: NextAuthOptions = {
  session: {
      strategy: "jwt",
      maxAge: 60 * 60 * 24 * 30, // 30 DAYS
  },
  
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],

  callbacks: {
    async signIn({user, account, profile}) {
      if (!profile) return false;

      await prisma.user.upsert({
        where: {
          id: profile.sub
        },
        create: {
          id: profile.sub,
          firstName: profile.given_name,
          lastName: profile.family_name,
          email: profile.email!,
          profileSrc: profile.picture,
          isVerified: profile.email_verified,
        },
        update: {
          firstName: profile.given_name,
          lastName: profile.family_name,
          profileSrc: profile.picture,
        }
      })

      return true;
    },

    async jwt({ token, user, account, profile }) {
      if (user) {
        token.id = user.id;
        token.email = user.email;
      }

      if (token.id) {
        //
      }

      return {};
    },

    async session({session, token}) {

      return session;
    }
  },
};