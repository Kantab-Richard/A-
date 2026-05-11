import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: DefaultSession["user"] & {
      id: string;
      role: "admin" | "editor" | "student" | "user";
    };
    accessToken?: string;
  }

  interface User {
    id: string;
    _id: string;
    role: "admin" | "editor" | "student" | "user";
    accessToken?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    role?: "admin" | "editor" | "student" | "user";
    accessToken?: string;
  }
}
