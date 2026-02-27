import NextAuth from "next-auth";

declare module "next-auth" {
  interface Profile {
    sub: string;
    given_name: string;
    family_name?: string | null;
    email_verified: boolean;
    picture: string;
  }
}